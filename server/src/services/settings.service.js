import { settingsRepository } from '../repositories/settings.repository.js';
import { authRepository } from '../repositories/auth.repository.js';
import { logger } from '../utils/logger.js';

export const settingsService = {
  getPreferences(userId) {
    return settingsRepository.getPreferences(userId);
  },

  async updatePreferences(userId, payload) {
    await settingsRepository.updatePreferences(userId, payload);
    return settingsRepository.getPreferences(userId);
  },

  listSessions(userId) {
    return authRepository.listUserSessions(userId);
  },

  revokeSession(sessionId, userId) {
    return authRepository.deleteUserSession(sessionId, userId);
  },

  async deleteAccount(userId) {
    await settingsRepository.softDeleteAccount(userId);
    logger.info({ userId }, 'User account soft-deleted upon explicit confirmation');
    return { deleted: true };
  },
};
