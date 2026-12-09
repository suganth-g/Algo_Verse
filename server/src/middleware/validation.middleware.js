import { ApiError } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { MESSAGES } from '../constants/messages.js';

export const validate = (schema, source = 'body') => (req, _res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    const details = result.error.issues.map((i) => ({
      path: i.path.join('.'),
      message: i.message,
    }));
    return next(
      new ApiError(HTTP_STATUS.BAD_REQUEST, MESSAGES.VALIDATION_ERROR, 'VALIDATION_ERROR', details)
    );
  }
  if (source !== 'query') {
    req[source] = result.data;
  } else {
    req.validatedQuery = result.data;
  }
  return next();
};
