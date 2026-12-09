import { prisma } from '../config/prisma.js';

export const authRepository = {
  findUserByEmail(email) {
    return prisma.user.findUnique({
      where: { email },
      include: {
        profile: true,
        roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
      },
    });
  },

  findUserById(id) {
    return prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
      },
    });
  },

  async createUserWithStudentRole({ email, username, passwordHash, fullName }) {
    return prisma.$transaction(async (tx) => {
      const studentRole = await tx.role.upsert({
        where: { name: 'STUDENT' },
        update: {},
        create: { name: 'STUDENT', description: 'Default student role' },
      });

      return tx.user.create({
        data: {
          email,
          username,
          passwordHash,
          profile: { create: { fullName } },
          roles: { create: { roleId: studentRole.id } },
        },
        include: {
          profile: true,
          roles: { include: { role: true } },
        },
      });
    });
  },

  updateLastLogin(userId) {
    return prisma.user.update({ where: { id: userId }, data: { lastLoginAt: new Date() } });
  },

  createRefreshToken(data) {
    return prisma.refreshToken.create({ data });
  },

  findRefreshTokenByHash(tokenHash) {
    return prisma.refreshToken.findUnique({ where: { tokenHash } });
  },

  revokeRefreshToken(id) {
    return prisma.refreshToken.update({ where: { id }, data: { revokedAt: new Date() } });
  },

  revokeTokenFamily(familyId) {
    return prisma.refreshToken.updateMany({
      where: { familyId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },

  revokeAllUserSessions(userId) {
    return prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },

  listUserSessions(userId) {
    return prisma.refreshToken.findMany({
      where: { userId, revokedAt: null, expiresAt: { gt: new Date() } },
      select: { id: true, userAgent: true, lastActiveAt: true, createdAt: true, expiresAt: true },
      orderBy: { lastActiveAt: 'desc' },
    });
  },

  deleteUserSession(id, userId) {
    return prisma.refreshToken.updateMany({
      where: { id, userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },

  createEmailVerificationToken(data) {
    return prisma.emailVerificationToken.create({ data });
  },

  findEmailVerificationToken(tokenHash) {
    return prisma.emailVerificationToken.findUnique({ where: { tokenHash } });
  },

  markEmailVerified(userId, tokenId) {
    return prisma.$transaction([
      prisma.user.update({ where: { id: userId }, data: { emailVerifiedAt: new Date() } }),
      prisma.emailVerificationToken.update({ where: { id: tokenId }, data: { usedAt: new Date() } }),
    ]);
  },

  createPasswordResetToken(data) {
    return prisma.passwordResetToken.create({ data });
  },

  findPasswordResetToken(tokenHash) {
    return prisma.passwordResetToken.findUnique({ where: { tokenHash } });
  },

  completePasswordReset(userId, tokenId, passwordHash) {
    return prisma.$transaction([
      prisma.user.update({ where: { id: userId }, data: { passwordHash } }),
      prisma.passwordResetToken.update({ where: { id: tokenId }, data: { usedAt: new Date() } }),
      prisma.refreshToken.updateMany({ where: { userId, revokedAt: null }, data: { revokedAt: new Date() } }),
    ]);
  },
};
