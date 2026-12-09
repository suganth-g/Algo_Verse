import { env } from '../config/env.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { MESSAGES } from '../constants/messages.js';
import { logger } from '../utils/logger.js';

function normalizeError(err) {
  if (err.isOperational) {
    return { statusCode: err.statusCode, code: err.code, message: err.message, details: err.details };
  }

  // Prisma connection / initialization failures (missing DATABASE_URL, unreachable DB, etc.)
  if (
    err.name === 'PrismaClientInitializationError' ||
    err.name === 'PrismaClientRustPanicError' ||
    (typeof err.code === 'string' && err.code.startsWith('P1'))
  ) {
    return {
      statusCode: 503,
      code: 'DATABASE_UNAVAILABLE',
      message: 'Database service is unavailable. Verify DATABASE_URL and PostgreSQL connectivity.',
    };
  }

  if (err.name === 'PrismaClientKnownRequestError') {
    if (err.code === 'P2002') {
      return { statusCode: 409, code: 'UNIQUE_CONSTRAINT', message: 'Resource already exists' };
    }
    if (err.code === 'P2025') {
      return { statusCode: 404, code: 'NOT_FOUND', message: 'Requested record was not found' };
    }
    return { statusCode: 400, code: 'DATABASE_REQUEST_ERROR', message: 'Database request failed' };
  }

  if (err.name === 'PrismaClientValidationError') {
    return { statusCode: 400, code: 'DATABASE_VALIDATION_ERROR', message: 'Invalid database query' };
  }

  if (err.type === 'entity.parse.failed') {
    return { statusCode: HTTP_STATUS.BAD_REQUEST, code: 'INVALID_JSON', message: 'Malformed JSON request body' };
  }

  if (err.name === 'MulterError') {
    return { statusCode: HTTP_STATUS.BAD_REQUEST, code: 'UPLOAD_ERROR', message: err.message };
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return { statusCode: HTTP_STATUS.UNAUTHORIZED, code: 'INVALID_TOKEN', message: 'Invalid or expired token' };
  }

  return {
    statusCode: err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
    code: err.code || 'INTERNAL_SERVER_ERROR',
    message: MESSAGES.INTERNAL_ERROR,
  };
}

export function errorMiddleware(err, req, res, _next) {
  const normalized = normalizeError(err);

  if (normalized.statusCode >= 500) {
    logger.error({ err: { name: err.name, code: err.code, message: err.message }, requestId: req.id }, 'Server error');
  }

  return res.status(normalized.statusCode).json({
    success: false,
    message: normalized.message,
    error: {
      code: normalized.code,
      ...(normalized.details ? { details: normalized.details } : {}),
      ...(env.NODE_ENV === 'development' ? { stack: err.stack } : {}),
    },
  });
}
