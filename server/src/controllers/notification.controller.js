import { ApiResponse } from '../utils/ApiResponse.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { notificationService } from '../services/notification.service.js';

export const notificationController = {
  async list(req, res) {
    const { page = 1, limit = 10 } = req.validatedQuery || {};
    const { notifications, unreadCount, meta } = await notificationService.list(req.user.sub, page, limit);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Notifications fetched', { notifications, unreadCount }, meta);
  },

  async markRead(req, res) {
    await notificationService.markAsRead(req.params.notificationId, req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Notification marked as read', {});
  },

  async markAllRead(req, res) {
    await notificationService.markAllAsRead(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'All notifications marked as read', {});
  },
};
