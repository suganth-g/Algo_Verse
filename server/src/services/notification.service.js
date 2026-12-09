import { notificationRepository } from '../repositories/notification.repository.js';

export const notificationService = {
  async list(userId, page = 1, limit = 10) {
    const { items, total, unreadCount } = await notificationRepository.list(userId, page, limit);
    return {
      notifications: items,
      unreadCount,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  },

  markAsRead(notificationId, userId) {
    return notificationRepository.markAsRead(notificationId, userId);
  },

  markAllAsRead(userId) {
    return notificationRepository.markAllAsRead(userId);
  },
};
