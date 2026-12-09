import rateLimit from 'express-rate-limit';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { MESSAGES } from '../constants/messages.js';

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: MESSAGES.RATE_LIMIT,
    error: { code: 'TOO_MANY_REQUESTS' },
  },
  statusCode: HTTP_STATUS.TOO_MANY_REQUESTS,
});
