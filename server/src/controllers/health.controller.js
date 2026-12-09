import { ApiResponse } from '../utils/ApiResponse.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { getHealthStatus, getReadinessStatus } from '../services/health.service.js';

export function healthCheck(_req, res) {
  return ApiResponse.success(res, HTTP_STATUS.OK, 'Service is healthy', getHealthStatus());
}

export async function readinessCheck(_req, res) {
  const status = await getReadinessStatus();
  return ApiResponse.success(res, HTTP_STATUS.OK, 'Service is ready', status);
}
