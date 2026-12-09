import { ApiResponse } from '../utils/ApiResponse.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { profileService } from '../services/profile.service.js';

export const profileController = {
  async getMe(req, res) {
    const data = await profileService.getMyProfile(req.user.sub);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Profile fetched', data);
  },

  async updateMe(req, res) {
    const data = await profileService.updateMyProfile(req.user.sub, req.body);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Profile updated', data);
  },

  async uploadAvatar(req, res) {
    const data = await profileService.updateAvatar(req.user.sub, req.file);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Avatar updated', data);
  },

  async updatePrivacy(req, res) {
    const data = await profileService.updatePrivacy(req.user.sub, req.body);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Privacy settings updated', data);
  },

  async getPublic(req, res) {
    const data = await profileService.getPublicProfile(req.params.username);
    return ApiResponse.success(res, HTTP_STATUS.OK, 'Public profile fetched', data);
  },
};
