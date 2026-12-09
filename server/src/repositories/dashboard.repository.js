import { prisma } from '../config/prisma.js';

export const dashboardRepository = {
  getStatistics(userId) {
    return prisma.userStatistics.findUnique({ where: { userId } });
  },

  getStreak(userId) {
    return prisma.userStreak.findUnique({ where: { userId } });
  },

  countSubmissions(userId) {
    return prisma.submission.count({ where: { userId } });
  },

  getLearningProgress(userId) {
    return prisma.learningProgress.findMany({
      where: { userId },
      include: { course: { select: { id: true, slug: true, title: true, level: true } } },
      orderBy: { updatedAt: 'desc' },
    });
  },

  getRecentSubmissions(userId, limit = 5) {
    return prisma.submission.findMany({
      where: { userId },
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        language: true,
        status: true,
        createdAt: true,
        problem: { select: { id: true, slug: true, title: true, difficulty: true } },
      },
    });
  },

  getDailyActivities(userId, sinceDate) {
    return prisma.dailyActivity.findMany({
      where: { userId, activityDate: { gte: sinceDate } },
      orderBy: { activityDate: 'asc' },
      select: {
        activityDate: true,
        problemsSolved: true,
        lessonsDone: true,
        minutesSpent: true,
      },
    });
  },

  getGoals(userId) {
    return prisma.userGoal.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
    });
  },

  async upsertGoal(userId, { title, targetValue }) {
    const existing = await prisma.userGoal.findFirst({ where: { userId, title } });
    if (existing) {
      return prisma.userGoal.update({
        where: { id: existing.id },
        data: { targetValue },
      });
    }
    return prisma.userGoal.create({ data: { userId, title, targetValue } });
  },

  getEarnedAchievements(userId) {
    return prisma.userAchievement.findMany({
      where: { userId },
      include: { achievement: true },
      orderBy: { earnedAt: 'desc' },
    });
  },

  async getLanguageBreakdown(userId) {
    return prisma.submission.groupBy({
      by: ['language'],
      where: { userId },
      _count: { language: true },
    });
  },
};
