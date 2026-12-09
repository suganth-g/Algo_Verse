import { prisma } from '../config/prisma.js';

export const profileRepository = {
  findPrivateProfile(userId) {
    return prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        username: true,
        emailVerifiedAt: true,
        createdAt: true,
        profile: true,
      },
    });
  },

  findByUsername(username) {
    return prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        isActive: true,
        deletedAt: true,
        createdAt: true,
        profile: {
          select: {
            fullName: true,
            bio: true,
            avatarUrl: true,
            college: true,
            degree: true,
            department: true,
            graduationYear: true,
            location: true,
            githubUrl: true,
            linkedinUrl: true,
            portfolioUrl: true,
            preferredLanguages: true,
            skills: true,
            isPublic: true,
            showActivity: true,
            showAchievements: true,
          },
        },
        statistics: {
          select: {
            totalSolved: true,
            easySolved: true,
            mediumSolved: true,
            hardSolved: true,
            totalXp: true,
            level: true,
          },
        },
      },
    });
  },

  findUserByUsernameExcludeId(username, excludeId) {
    return prisma.user.findFirst({
      where: { username, NOT: { id: excludeId } },
      select: { id: true },
    });
  },

  async updateProfile(userId, username, profileData) {
    return prisma.$transaction(async (tx) => {
      if (username) {
        await tx.user.update({ where: { id: userId }, data: { username } });
      }
      return tx.userProfile.upsert({
        where: { userId },
        update: profileData,
        create: {
          userId,
          fullName: profileData.fullName || 'AlgoVerse Student',
          ...profileData,
        },
      });
    });
  },

  updateAvatar(userId, avatarUrl) {
    return prisma.userProfile.update({
      where: { userId },
      data: { avatarUrl },
    });
  },

  updatePrivacy(userId, privacyData) {
    return prisma.userProfile.update({
      where: { userId },
      data: privacyData,
    });
  },
};
