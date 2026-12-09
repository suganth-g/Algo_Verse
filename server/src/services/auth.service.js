import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { authRepository } from '../repositories/auth.repository.js';
import { ApiError } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  hashToken,
  generateOpaqueToken,
} from '../utils/tokens.js';
import { sendEmail } from '../utils/email.js';
import { env } from '../config/env.js';

const primaryClientUrl = () => env.CLIENT_URL.split(',')[0].trim().replace(/\/+$/, '');

function extractClaims(user) {
  const roles = user.roles?.map((ur) => ur.role.name) || ['STUDENT'];
  const permissions = Array.from(
    new Set(
      user.roles?.flatMap((ur) => ur.role.permissions?.map((rp) => rp.permission.code) || []) || []
    )
  );
  return { sub: user.id, email: user.email, roles, permissions };
}

function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    fullName: user.profile?.fullName || user.username,
    emailVerifiedAt: user.emailVerifiedAt,
    roles: user.roles?.map((ur) => ur.role.name) || ['STUDENT'],
  };
}

export const authService = {
  async register({ fullName, email, password }) {
    const existing = await authRepository.findUserByEmail(email);
    if (existing) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Email is already registered', 'EMAIL_EXISTS');
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const username = `${email.split('@')[0]}_${crypto.randomBytes(2).toString('hex')}`;
    const user = await authRepository.createUserWithStudentRole({
      email,
      username,
      passwordHash,
      fullName,
    });

    const rawToken = generateOpaqueToken();
    await authRepository.createEmailVerificationToken({
      userId: user.id,
      tokenHash: hashToken(rawToken),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    const emailResult = await sendEmail({
      to: email,
      subject: 'Verify your AlgoVerse email',
      text: `Verify your email: ${primaryClientUrl()}/verify-email?token=${rawToken}`,
    });

    return { user: sanitizeUser(user), emailDelivered: emailResult.delivered };
  },

  async login({ email, password, userAgent }) {
    const user = await authRepository.findUserByEmail(email);
    if (!user || !user.isActive) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid email or password', 'INVALID_CREDENTIALS');
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid email or password', 'INVALID_CREDENTIALS');
    }

    await authRepository.updateLastLogin(user.id);

    const claims = extractClaims(user);
    const accessToken = signAccessToken(claims);
    const familyId = crypto.randomUUID();
    const refreshToken = signRefreshToken({ sub: user.id, familyId });

    await authRepository.createRefreshToken({
      userId: user.id,
      tokenHash: hashToken(refreshToken),
      familyId,
      userAgent: userAgent?.slice(0, 200) || null,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return { user: sanitizeUser(user), accessToken, refreshToken };
  },

  async refresh(rawRefreshToken, userAgent) {
    if (!rawRefreshToken) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Refresh token required', 'UNAUTHORIZED');
    }

    let decoded;
    try {
      decoded = verifyRefreshToken(rawRefreshToken);
    } catch {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid refresh token', 'INVALID_TOKEN');
    }

    const stored = await authRepository.findRefreshTokenByHash(hashToken(rawRefreshToken));
    if (!stored) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Session not found', 'INVALID_TOKEN');
    }

    // Reuse detection: if a revoked token is reused, revoke the entire token family
    if (stored.revokedAt) {
      await authRepository.revokeTokenFamily(stored.familyId);
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Refresh token reuse detected', 'TOKEN_REUSE');
    }

    if (stored.expiresAt < new Date()) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Refresh token expired', 'TOKEN_EXPIRED');
    }

    await authRepository.revokeRefreshToken(stored.id);

    const user = await authRepository.findUserById(decoded.sub);
    if (!user || !user.isActive) {
      throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Account inactive', 'UNAUTHORIZED');
    }

    const accessToken = signAccessToken(extractClaims(user));
    const nextRefreshToken = signRefreshToken({ sub: user.id, familyId: stored.familyId });

    await authRepository.createRefreshToken({
      userId: user.id,
      tokenHash: hashToken(nextRefreshToken),
      familyId: stored.familyId,
      userAgent: userAgent?.slice(0, 200) || null,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return { accessToken, refreshToken: nextRefreshToken, user: sanitizeUser(user) };
  },

  async logout(rawRefreshToken) {
    if (!rawRefreshToken) return;
    const stored = await authRepository.findRefreshTokenByHash(hashToken(rawRefreshToken));
    if (stored && !stored.revokedAt) {
      await authRepository.revokeRefreshToken(stored.id);
    }
  },

  async logoutAll(userId) {
    await authRepository.revokeAllUserSessions(userId);
  },

  async me(userId) {
    const user = await authRepository.findUserById(userId);
    if (!user) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'User not found', 'NOT_FOUND');
    }
    return sanitizeUser(user);
  },

  async verifyEmail(rawToken) {
    const record = await authRepository.findEmailVerificationToken(hashToken(rawToken));
    if (!record || record.usedAt || record.expiresAt < new Date()) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid or expired verification token', 'INVALID_TOKEN');
    }
    await authRepository.markEmailVerified(record.userId, record.id);
    return { verified: true };
  },

  async resendVerification(email) {
    const user = await authRepository.findUserByEmail(email);
    if (!user || user.emailVerifiedAt) {
      return { sent: true };
    }
    const rawToken = generateOpaqueToken();
    await authRepository.createEmailVerificationToken({
      userId: user.id,
      tokenHash: hashToken(rawToken),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });
    await sendEmail({
      to: email,
      subject: 'Verify your AlgoVerse email',
      text: `Verify your email: ${primaryClientUrl()}/verify-email?token=${rawToken}`,
    });
    return { sent: true };
  },

  async forgotPassword(email) {
    const user = await authRepository.findUserByEmail(email);
    if (!user) return { sent: true };

    const rawToken = generateOpaqueToken();
    await authRepository.createPasswordResetToken({
      userId: user.id,
      tokenHash: hashToken(rawToken),
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    });
    await sendEmail({
      to: email,
      subject: 'Reset your AlgoVerse password',
      text: `Reset your password: ${primaryClientUrl()}/reset-password?token=${rawToken}`,
    });
    return { sent: true };
  },

  async resetPassword({ token, password }) {
    const record = await authRepository.findPasswordResetToken(hashToken(token));
    if (!record || record.usedAt || record.expiresAt < new Date()) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid or expired reset token', 'INVALID_TOKEN');
    }
    const passwordHash = await bcrypt.hash(password, 12);
    await authRepository.completePasswordReset(record.userId, record.id, passwordHash);
    return { reset: true };
  },

  listSessions(userId) {
    return authRepository.listUserSessions(userId);
  },

  revokeSession(sessionId, userId) {
    return authRepository.deleteUserSession(sessionId, userId);
  },
};
