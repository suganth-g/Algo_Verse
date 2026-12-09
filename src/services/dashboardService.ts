import { apiClient } from './api/apiClient';

export const dashboardService = {
  getOverview: () => apiClient.get('/dashboard/overview').then((r) => r.data.data),
  getStatistics: () => apiClient.get('/dashboard/statistics').then((r) => r.data.data),
  getActivityCalendar: (days = 90) =>
    apiClient.get(`/dashboard/activity-calendar?days=${days}`).then((r) => r.data.data),
  getLearningOverview: () => apiClient.get('/dashboard/learning-overview').then((r) => r.data.data),
  getCodingOverview: () => apiClient.get('/dashboard/coding-overview').then((r) => r.data.data),
  upsertGoal: (payload: { title: string; targetValue: number }) =>
    apiClient.put('/dashboard/goals', payload).then((r) => r.data.data.goal),

  getMyProfile: () => apiClient.get('/profile/me').then((r) => r.data.data),
  updateMyProfile: (payload: Record<string, unknown>) =>
    apiClient.patch('/profile/me', payload).then((r) => r.data.data),
  uploadAvatar: (file: File) => {
    const form = new FormData();
    form.append('avatar', file);
    return apiClient
      .post('/profile/avatar', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => r.data.data);
  },
  updatePrivacy: (payload: { isPublic?: boolean; showActivity?: boolean; showAchievements?: boolean }) =>
    apiClient.patch('/profile/privacy', payload).then((r) => r.data.data),
  getPublicProfile: (username: string) =>
    apiClient.get(`/profile/${encodeURIComponent(username)}`).then((r) => r.data.data),

  listNotifications: (page = 1, limit = 10) =>
    apiClient.get(`/notifications?page=${page}&limit=${limit}`).then((r) => r.data),
  markNotificationRead: (id: string) =>
    apiClient.patch(`/notifications/${id}/read`).then((r) => r.data),
  markAllNotificationsRead: () =>
    apiClient.patch('/notifications/read-all').then((r) => r.data),

  getPreferences: () => apiClient.get('/settings/preferences').then((r) => r.data.data.preferences),
  updatePreferences: (payload: Record<string, unknown>) =>
    apiClient.patch('/settings/preferences', payload).then((r) => r.data.data.preferences),
  listSessions: () => apiClient.get('/settings/sessions').then((r) => r.data.data.sessions),
  revokeSession: (id: string) => apiClient.delete(`/settings/sessions/${id}`).then((r) => r.data),
  deleteAccount: (confirmation: string) =>
    apiClient.delete('/settings/account', { data: { confirmation } }).then((r) => r.data),
};
