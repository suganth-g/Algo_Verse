import { dashboardRepository } from '../repositories/dashboard.repository.js';

function computeActivityLevel(entry) {
  const score = (entry.problemsSolved || 0) * 2 + (entry.lessonsDone || 0) + Math.floor((entry.minutesSpent || 0) / 20);
  if (score <= 0) return 0;
  if (score <= 2) return 1;
  if (score <= 5) return 2;
  if (score <= 9) return 3;
  return 4;
}

export const dashboardService = {
  async getOverview(userId) {
    const [stats, streak, submissionCount, courses, recentSubmissions, goals, achievements] = await Promise.all([
      dashboardRepository.getStatistics(userId),
      dashboardRepository.getStreak(userId),
      dashboardRepository.countSubmissions(userId),
      dashboardRepository.getLearningProgress(userId),
      dashboardRepository.getRecentSubmissions(userId, 5),
      dashboardRepository.getGoals(userId),
      dashboardRepository.getEarnedAchievements(userId),
    ]);

    return {
      statistics: {
        totalSolved: stats?.totalSolved ?? 0,
        easySolved: stats?.easySolved ?? 0,
        mediumSolved: stats?.mediumSolved ?? 0,
        hardSolved: stats?.hardSolved ?? 0,
        acceptanceRate: stats?.acceptanceRate ?? 0,
        totalSubmissions: submissionCount,
        totalXp: stats?.totalXp ?? 0,
        level: stats?.level ?? 1,
        coursesEnrolled: courses.length,
        coursesCompleted: courses.filter((c) => c.totalCount > 0 && c.completedCount >= c.totalCount).length,
      },
      streak: {
        currentStreak: streak?.currentStreak ?? 0,
        longestStreak: streak?.longestStreak ?? 0,
        lastActiveDate: streak?.lastActiveDate ?? null,
      },
      goals: goals.map((g) => ({
        id: g.id,
        title: g.title,
        targetValue: g.targetValue,
        currentVal: g.currentVal,
        percentage: g.targetValue > 0 ? Math.min(100, Math.round((g.currentVal / g.targetValue) * 100)) : 0,
        remaining: Math.max(0, g.targetValue - g.currentVal),
      })),
      recentSubmissions,
      learningOverview: courses.slice(0, 4),
      achievements: achievements.slice(0, 4).map((ua) => ({
        code: ua.achievement.code,
        title: ua.achievement.title,
        description: ua.achievement.description,
        xpReward: ua.achievement.xpReward,
        earnedAt: ua.earnedAt,
      })),
    };
  },

  async getStatistics(userId) {
    const [stats, streak, submissionCount, courses, activities] = await Promise.all([
      dashboardRepository.getStatistics(userId),
      dashboardRepository.getStreak(userId),
      dashboardRepository.countSubmissions(userId),
      dashboardRepository.getLearningProgress(userId),
      dashboardRepository.getDailyActivities(userId, new Date(0)),
    ]);

    const totalMinutes = activities.reduce((sum, a) => sum + (a.minutesSpent || 0), 0);

    return {
      totalSolved: stats?.totalSolved ?? 0,
      easySolved: stats?.easySolved ?? 0,
      mediumSolved: stats?.mediumSolved ?? 0,
      hardSolved: stats?.hardSolved ?? 0,
      totalSubmissions: submissionCount,
      totalLearningHours: Number((totalMinutes / 60).toFixed(1)),
      coursesEnrolled: courses.length,
      coursesCompleted: courses.filter((c) => c.totalCount > 0 && c.completedCount >= c.totalCount).length,
      currentStreak: streak?.currentStreak ?? 0,
      longestStreak: streak?.longestStreak ?? 0,
      totalXp: stats?.totalXp ?? 0,
      level: stats?.level ?? 1,
    };
  },

  async getRecentActivity(userId) {
    const since = new Date(Date.now() - 30 * 86400000);
    const [activities, submissions] = await Promise.all([
      dashboardRepository.getDailyActivities(userId, since),
      dashboardRepository.getRecentSubmissions(userId, 10),
    ]);
    return { activities, submissions };
  },

  async getActivityCalendar(userId, days = 90) {
    const since = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate() - days));
    const [records, streak] = await Promise.all([
      dashboardRepository.getDailyActivities(userId, since),
      dashboardRepository.getStreak(userId),
    ]);

    const entries = records.map((r) => ({
      date: r.activityDate.toISOString().slice(0, 10),
      problemsSolved: r.problemsSolved,
      lessonsDone: r.lessonsDone,
      minutesSpent: r.minutesSpent,
      level: computeActivityLevel(r),
    }));

    return {
      timezone: 'UTC',
      totalActiveDays: entries.filter((e) => e.level > 0).length,
      currentStreak: streak?.currentStreak ?? 0,
      longestStreak: streak?.longestStreak ?? 0,
      entries,
    };
  },

  async getLearningOverview(userId) {
    const courses = await dashboardRepository.getLearningProgress(userId);
    const inProgress = courses.filter((c) => c.completedCount < c.totalCount || c.totalCount === 0);
    const completed = courses.filter((c) => c.totalCount > 0 && c.completedCount >= c.totalCount);
    return {
      enrolled: courses,
      inProgress,
      completed,
      recommendedAction: inProgress[0] ? `Continue ${inProgress[0].course.title}` : null,
    };
  },

  async getCodingOverview(userId) {
    const [stats, recentSubmissions, languages] = await Promise.all([
      dashboardRepository.getStatistics(userId),
      dashboardRepository.getRecentSubmissions(userId, 15),
      dashboardRepository.getLanguageBreakdown(userId),
    ]);
    return {
      totalSolved: stats?.totalSolved ?? 0,
      difficultyBreakdown: {
        easy: stats?.easySolved ?? 0,
        medium: stats?.mediumSolved ?? 0,
        hard: stats?.hardSolved ?? 0,
      },
      recentSubmissions,
      languageDistribution: languages.map((l) => ({
        language: l.language,
        count: l._count.language,
      })),
    };
  },

  async getAchievements(userId) {
    const earned = await dashboardRepository.getEarnedAchievements(userId);
    return {
      totalXpFromAchievements: earned.reduce((acc, a) => acc + a.achievement.xpReward, 0),
      achievements: earned.map((ua) => ({
        code: ua.achievement.code,
        title: ua.achievement.title,
        description: ua.achievement.description,
        xpReward: ua.achievement.xpReward,
        earnedAt: ua.earnedAt,
      })),
    };
  },

  getGoals(userId) {
    return dashboardRepository.getGoals(userId);
  },

  upsertGoal(userId, payload) {
    return dashboardRepository.upsertGoal(userId, payload);
  },
};
