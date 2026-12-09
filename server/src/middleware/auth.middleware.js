import { ApiError } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { verifyAccessToken } from '../utils/tokens.js';

export function authenticate(req, _res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Authentication required', 'UNAUTHORIZED'));
  }

  const token = authHeader.slice(7);
  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded;
    return next();
  } catch {
    return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid or expired token', 'INVALID_TOKEN'));
  }
}

export function requireRole(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Authentication required', 'UNAUTHORIZED'));
    }
    const userRoles = req.user.roles || [];
    const hasRole = allowedRoles.some((r) => userRoles.includes(r));
    if (!hasRole) {
      return next(new ApiError(HTTP_STATUS.FORBIDDEN, 'Insufficient role permissions', 'FORBIDDEN'));
    }
    return next();
  };
}

export function requirePermission(...requiredPermissions) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Authentication required', 'UNAUTHORIZED'));
    }
    const userPerms = req.user.permissions || [];
    const hasAll = requiredPermissions.every((p) => userPerms.includes(p));
    if (!hasAll) {
      return next(new ApiError(HTTP_STATUS.FORBIDDEN, 'Missing required permission', 'FORBIDDEN'));
    }
    return next();
  };
}

export const authorize = requireRole;
