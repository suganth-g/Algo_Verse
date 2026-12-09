import { ApiResponse } from '../utils/ApiResponse.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { dashboardService } from '../services/dashboard.service.js';

export const dashboardController = {
  async overview(req, res) {
    const data = await dashboardService.getOverview(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Dashboard overview fetched', data);
  },

  async statistics(req, res) {
    const data = await dashboardService.getStatistics(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Dashboard statistics fetched', data);
  },

  async recentActivity(req, res) {
    const data = await dashboardService.getRecentActivity(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Recent activity fetched', data);
  },

  async activityCalendar(req, res) {
    const days = req.validatedQuery?.days ?? 90;
    const data = await dashboardService.getActivityCalendar(req.user.sub, days);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Activity calendar fetched', data);
  },

  async learningOverview(req, res) {
    const data = await dashboardService.getLearningOverview(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Learning overview fetched', data);
  },

  async codingOverview(req, res) {
    const data = await dashboardService.getCodingOverview(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Coding overview fetched', data);
  },

  async achievements(req, res) {
    const data = await dashboardService.getAchievements(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Achievements fetched', data);
  },

  async getGoals(req, res) {
    const data = await dashboardService.getGoals(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Goals fetched', { goals: data });
  },

  async upsertGoal(req, res) {
    const goal = await dashboardService.upsertGoal(req.user.sub, req.body);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Daily goal updated', { goal });
  },
};
