import { profileRepository } from '../repositories/profile.repository.js';
import { dashboardRepository } from '../repositories/dashboard.repository.js';
import { ApiError } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

export const profileService = {
  async getMyProfile(userId) {
    const user = await profileRepository.findPrivateProfile(userId);
    if (!user) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Profile not found', 'NOT_FOUND');
    }
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      emailVerified: Boolean(user.emailVerifiedAt),
      emailVerifiedAt: user.emailVerifiedAt,
      createdAt: user.createdAt,
      profile: user.profile,
    };
  },

  async updateMyProfile(userId, payload) {
    const { username, ...profileFields } = payload;

    if (username) {
      const taken = await profileRepository.findUserByUsernameExcludeId(username, userId);
      if (taken) {
        throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Username is already taken', 'USERNAME_EXISTS');
      }
    }

    const updated = await profileRepository.updateProfile(userId, username, profileFields);
    return { profile: updated };
  },

  async updateAvatar(userId, file) {
    if (!file) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Avatar image file is required', 'FILE_REQUIRED');
    }
    const avatarUrl = `/uploads/${file.filename}`;
    const updated = await profileRepository.updateAvatar(userId, avatarUrl);
    return { avatarUrl: updated.avatarUrl };
  },

  async updatePrivacy(userId, payload) {
    const updated = await profileRepository.updatePrivacy(userId, payload);
    return {
      isPublic: updated.isPublic,
      showActivity: updated.showActivity,
      showAchievements: updated.showAchievements,
    };
  },

  async getPublicProfile(username) {
    const user = await profileRepository.findByUsername(username);
    if (!user || !user.isActive || user.deletedAt) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Public profile not found', 'NOT_FOUND');
    }
    if (!user.profile?.isPublic) {
      throw new ApiError(HTTP_STATUS.FORBIDDEN, 'This profile is private', 'PROFILE_PRIVATE');
    }

    const [achievements, streak] = await Promise.all([
      user.profile.showAchievements ? dashboardRepository.getEarnedAchievements(user.id) : Promise.resolve([]),
      user.profile.showActivity ? dashboardRepository.getStreak(user.id) : Promise.resolve(null),
    ]);

    return {
      username: user.username,
      joinedAt: user.createdAt,
      profile: {
        fullName: user.profile.fullName,
        bio: user.profile.bio,
        avatarUrl: user.profile.avatarUrl,
        college: user.profile.college,
        degree: user.profile.degree,
        department: user.profile.department,
        graduationYear: user.profile.graduationYear,
        location: user.profile.location,
        githubUrl: user.profile.githubUrl,
        linkedinUrl: user.profile.linkedinUrl,
        portfolioUrl: user.profile.portfolioUrl,
        preferredLanguages: user.profile.preferredLanguages,
        skills: user.profile.skills,
      },
      statistics: user.statistics
        ? {
            totalSolved: user.statistics.totalSolved,
            easySolved: user.statistics.easySolved,
            mediumSolved: user.statistics.mediumSolved,
            hardSolved: user.statistics.hardSolved,
            totalXp: user.statistics.totalXp,
            level: user.statistics.level,
          }
        : null,
      activitySummary: user.profile.showActivity
        ? {
            currentStreak: streak?.currentStreak ?? 0,
            longestStreak: streak?.longestStreak ?? 0,
          }
        : null,
      achievements: user.profile.showAchievements
        ? achievements.map((ua) => ({
            code: ua.achievement.code,
            title: ua.achievement.title,
            description: ua.achievement.description,
            earnedAt: ua.earnedAt,
          }))
        : [],
    };
  },
};
