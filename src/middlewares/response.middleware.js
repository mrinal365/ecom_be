import { HTTP_STATUS, ERROR_CODES, MESSAGES } from '../constants/index.js';

/**
 * Attaches standardized `res.success` and `res.error` helpers matching the API contract.
 */
const responseMiddleware = (req, res, next) => {
  res.success = (
    data = {},
    message = MESSAGES.GENERAL.SUCCESS,
    statusCode = HTTP_STATUS.OK,
    meta = null,
  ) => {
    return res.status(statusCode).json({
      success: true,
      message,
      data: data ?? {},
      meta: meta ?? null,
    });
  };

  res.error = (
    message = MESSAGES.GENERAL.ERROR,
    statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    code = ERROR_CODES.INTERNAL_ERROR,
    details = null,
  ) => {
    return res.status(statusCode).json({
      success: false,
      message,
      error: {
        code,
        details: details ?? null,
      },
    });
  };

  next();
};

export default responseMiddleware;
