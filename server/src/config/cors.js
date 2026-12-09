import { env } from './env.js';
import { ApiError } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

const configuredOrigins = env.CLIENT_URL.split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

if (configuredOrigins.includes('http://localhost:5173')) {
  for (const localOrigin of ['http://localhost:4173', 'http://127.0.0.1:5173', 'http://127.0.0.1:4173']) {
    if (!configuredOrigins.includes(localOrigin)) {
      configuredOrigins.push(localOrigin);
    }
  }
}

export const corsOptions = {
  origin(origin, callback) {
    const normalized = origin ? origin.replace(/\/+$/, '') : origin;
    if (!normalized || configuredOrigins.includes(normalized)) {
      return callback(null, true);
    }
    return callback(new ApiError(HTTP_STATUS.FORBIDDEN, 'CORS policy: Origin not allowed', 'CORS_FORBIDDEN'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
};
