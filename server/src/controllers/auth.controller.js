import { ApiResponse } from '../utils/ApiResponse.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { authService } from '../services/auth.service.js';
import { env } from '../config/env.js';

const REFRESH_COOKIE = 'algoverse_refresh';

function setRefreshCookie(res, token) {
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: `${env.API_PREFIX}/auth`,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearRefreshCookie(res) {
  res.clearCookie(REFRESH_COOKIE, { path: `${env.API_PREFIX}/auth` });
}

export const authController = {
  async register(req, res) {
    const result = await authService.register(req.body);
    return ApiResponse.success(res, HTTP_STATUS.CREATED, 'Registration successful', result);
  },

  async login(req, res) {
    const { user, accessToken, refreshToken } = await authService.login({
      ...req.body,
      userAgent: req.headers['user-agent'],
    });
    setRefreshCookie(res, refreshToken);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Login successful', { user, accessToken });
  },

  async refresh(req, res) {
    const rawToken = req.cookies?.[REFRESH_COOKIE] || req.body?.refreshToken;
    const { accessToken, refreshToken, user } = await authService.refresh(
      rawToken,
      req.headers['user-agent']
    );
    setRefreshCookie(res, refreshToken);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Token refreshed', { accessToken, user });
  },

  async logout(req, res) {
    const rawToken = req.cookies?.[REFRESH_COOKIE];
    await authService.logout(rawToken);
    clearRefreshCookie(res);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Logged out successfully', {});
  },

  async logoutAll(req, res) {
    await authService.logoutAll(req.user.sub);
    clearRefreshCookie(res);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Logged out from all sessions', {});
  },

  async me(req, res) {
    const user = await authService.me(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Profile fetched', { user });
  },

  async verifyEmail(req, res) {
    const result = await authService.verifyEmail(req.body.token);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Email verified', result);
  },

  async resendVerification(req, res) {
    const result = await authService.resendVerification(req.body.email);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'If the account exists, a verification email was queued', result);
  },

  async forgotPassword(req, res) {
    const result = await authService.forgotPassword(req.body.email);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'If the account exists, a reset email was queued', result);
  },

  async resetPassword(req, res) {
    const result = await authService.resetPassword(req.body);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Password reset successful', result);
  },

  async listSessions(req, res) {
    const sessions = await authService.listSessions(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Active sessions', { sessions });
  },

  async revokeSession(req, res) {
    await authService.revokeSession(req.params.sessionId, req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Session revoked', {});
  },
};
