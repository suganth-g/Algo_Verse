import { prisma } from '../config/prisma.js';

export const settingsRepository = {
  async getPreferences(userId) {
    const [profile, notifPref] = await Promise.all([
      prisma.userProfile.findUnique({
        where: { userId },
        select: {
          themePreference: true,
          isPublic: true,
          showActivity: true,
          showAchievements: true,
        },
      }),
      prisma.notificationPreference.findUnique({ where: { userId } }),
    ]);
    return {
      themePreference: profile?.themePreference || 'system',
      isPublic: profile?.isPublic ?? true,
      showActivity: profile?.showActivity ?? true,
      showAchievements: profile?.showAchievements ?? true,
      emailEnabled: notifPref?.emailEnabled ?? true,
      inAppEnabled: notifPref?.inAppEnabled ?? true,
    };
  },

  async updatePreferences(userId, { themePreference, emailEnabled, inAppEnabled }) {
    return prisma.$transaction(async (tx) => {
      if (themePreference !== undefined) {
        await tx.userProfile.updateMany({
          where: { userId },
          data: { themePreference },
        });
      }
      if (emailEnabled !== undefined || inAppEnabled !== undefined) {
        await tx.notificationPreference.upsert({
          where: { userId },
          update: {
            ...(emailEnabled !== undefined ? { emailEnabled } : {}),
            ...(inAppEnabled !== undefined ? { inAppEnabled } : {}),
          },
          create: {
            userId,
            emailEnabled: emailEnabled ?? true,
            inAppEnabled: inAppEnabled ?? true,
          },
        });
      }
    });
  },

  async softDeleteAccount(userId) {
    return prisma.$transaction([
      prisma.user.update({
        where: { id: userId },
        data: { isActive: false, deletedAt: new Date() },
      }),
      prisma.refreshToken.updateMany({
        where: { userId, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);
  },
};
