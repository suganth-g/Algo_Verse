import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';
import { signAccessToken } from '../../src/utils/tokens.js';
import { dashboardRepository } from '../../src/repositories/dashboard.repository.js';
import { profileRepository } from '../../src/repositories/profile.repository.js';
import { notificationRepository } from '../../src/repositories/notification.repository.js';
import { settingsRepository } from '../../src/repositories/settings.repository.js';

describe('AlgoVerse Phase 06 Dashboard, Profile, Notifications & Settings', () => {
  const token = signAccessToken({ sub: 'user_1', email: 'student@algoverse.local', roles: ['STUDENT'], permissions: [] });

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('rejects unauthenticated requests across all private Phase 06 endpoints', async () => {
    const endpoints = [
      ['get', '/api/v1/dashboard/overview'],
      ['get', '/api/v1/dashboard/statistics'],
      ['get', '/api/v1/profile/me'],
      ['patch', '/api/v1/profile/me'],
      ['get', '/api/v1/notifications'],
      ['get', '/api/v1/settings/preferences'],
      ['get', '/api/v1/settings/sessions'],
    ];

    for (const [method, path] of endpoints) {
      const res = await request(app)[method](path);
      expect(res.status).toBe(401);
      expect(res.body.error.code).toBe('UNAUTHORIZED');
    }
  });

  it('returns empty zeroed dashboard statistics for a new authenticated user', async () => {
    vi.spyOn(dashboardRepository, 'getStatistics').mockResolvedValue(null);
    vi.spyOn(dashboardRepository, 'getStreak').mockResolvedValue(null);
    vi.spyOn(dashboardRepository, 'countSubmissions').mockResolvedValue(0);
    vi.spyOn(dashboardRepository, 'getLearningProgress').mockResolvedValue([]);
    vi.spyOn(dashboardRepository, 'getRecentSubmissions').mockResolvedValue([]);
    vi.spyOn(dashboardRepository, 'getGoals').mockResolvedValue([]);
    vi.spyOn(dashboardRepository, 'getEarnedAchievements').mockResolvedValue([]);

    const res = await request(app)
      .get('/api/v1/dashboard/overview')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.statistics.totalSolved).toBe(0);
    expect(res.body.data.streak.currentStreak).toBe(0);
    expect(res.body.data.goals).toEqual([]);
  });

  it('calculates UTC activity calendar levels accurately without inventing missing days', async () => {
    vi.spyOn(dashboardRepository, 'getDailyActivities').mockResolvedValue([
      { activityDate: new Date('2026-12-01T00:00:00.000Z'), problemsSolved: 3, lessonsDone: 1, minutesSpent: 40 },
    ]);
    vi.spyOn(dashboardRepository, 'getStreak').mockResolvedValue({ currentStreak: 1, longestStreak: 1 });

    const res = await request(app)
      .get('/api/v1/dashboard/activity-calendar?days=30')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.timezone).toBe('UTC');
    expect(res.body.data.entries.length).toBe(1);
    expect(res.body.data.entries[0].date).toBe('2026-12-01');
    expect(res.body.data.entries[0].level).toBe(3);
  });

  it('rejects duplicate username or invalid URLs on PATCH /api/v1/profile/me', async () => {
    const badUrlRes = await request(app)
      .patch('/api/v1/profile/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ fullName: 'Aarav Mehta', githubUrl: 'not-a-url' });
    expect(badUrlRes.status).toBe(400);
    expect(badUrlRes.body.error.code).toBe('VALIDATION_ERROR');

    vi.spyOn(profileRepository, 'findUserByUsernameExcludeId').mockResolvedValue({ id: 'other_user' });
    const dupRes = await request(app)
      .patch('/api/v1/profile/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ fullName: 'Aarav Mehta', username: 'taken_user' });
    expect(dupRes.status).toBe(400);
    expect(dupRes.body.error.code).toBe('USERNAME_EXISTS');
  });

  it('enforces public profile privacy and excludes sensitive fields', async () => {
    vi.spyOn(profileRepository, 'findByUsername').mockResolvedValue({
      id: 'user_2',
      username: 'private_user',
      isActive: true,
      deletedAt: null,
      createdAt: new Date(),
      profile: { isPublic: false, fullName: 'Private User' },
      statistics: null,
    });

    const privateRes = await request(app).get('/api/v1/profile/private_user');
    expect(privateRes.status).toBe(403);
    expect(privateRes.body.error.code).toBe('PROFILE_PRIVATE');

    vi.spyOn(profileRepository, 'findByUsername').mockResolvedValue({
      id: 'user_3',
      username: 'public_dev',
      isActive: true,
      deletedAt: null,
      createdAt: new Date(),
      profile: {
        isPublic: true,
        showActivity: false,
        showAchievements: false,
        fullName: 'Public Dev',
        bio: 'Algorithms enthusiast',
        preferredLanguages: ['TypeScript'],
        skills: ['Graphs'],
      },
      statistics: { totalSolved: 10, easySolved: 5, mediumSolved: 4, hardSolved: 1, totalXp: 500, level: 2 },
    });

    const pubRes = await request(app).get('/api/v1/profile/public_dev');
    expect(pubRes.status).toBe(200);
    expect(pubRes.body.data.username).toBe('public_dev');
    expect(pubRes.body.data.email).toBeUndefined();
    expect(pubRes.body.data.activitySummary).toBeNull();
  });

  it('supports paginated notifications and user-scoped mark-as-read', async () => {
    vi.spyOn(notificationRepository, 'list').mockResolvedValue({
      items: [{ id: 'n1', title: 'Goal Reached', body: 'Completed 3 problems', isRead: false, createdAt: new Date() }],
      total: 1,
      unreadCount: 1,
    });
    const listRes = await request(app)
      .get('/api/v1/notifications?page=1&limit=10')
      .set('Authorization', `Bearer ${token}`);
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.unreadCount).toBe(1);
    expect(listRes.body.meta.totalPages).toBe(1);

    const markSpy = vi.spyOn(notificationRepository, 'markAsRead').mockResolvedValue({ count: 1 });
    const markRes = await request(app)
      .patch('/api/v1/notifications/n1/read')
      .set('Authorization', `Bearer ${token}`);
    expect(markRes.status).toBe(200);
    expect(markSpy).toHaveBeenCalledWith('n1', 'user_1');
  });

  it('requires explicit confirmation before soft-deleting an account', async () => {
    const badRes = await request(app)
      .delete('/api/v1/settings/account')
      .set('Authorization', `Bearer ${token}`)
      .send({ confirmation: 'NOPE' });
    expect(badRes.status).toBe(400);

    const delSpy = vi.spyOn(settingsRepository, 'softDeleteAccount').mockResolvedValue([]);
    const okRes = await request(app)
      .delete('/api/v1/settings/account')
      .set('Authorization', `Bearer ${token}`)
      .send({ confirmation: 'DELETE MY ACCOUNT' });
    expect(okRes.status).toBe(200);
    expect(delSpy).toHaveBeenCalledWith('user_1');
  });
});
