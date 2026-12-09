import { ApiResponse } from '../utils/ApiResponse.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { settingsService } from '../services/settings.service.js';

export const settingsController = {
  async getPreferences(req, res) {
    const preferences = await settingsService.getPreferences(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Preferences fetched', { preferences });
  },

  async updatePreferences(req, res) {
    const preferences = await settingsService.updatePreferences(req.user.sub, req.body);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Preferences updated', { preferences });
  },

  async listSessions(req, res) {
    const sessions = await settingsService.listSessions(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Active sessions fetched', { sessions });
  },

  async revokeSession(req, res) {
    await settingsService.revokeSession(req.params.sessionId, req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Session revoked', {});
  },

  async deleteAccount(req, res) {
    const result = await settingsService.deleteAccount(req.user.sub);
    res.clearCookie('algoverse_refresh', { path: '/api/v1/auth' });
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Account scheduled for deletion', result);
  },
};
