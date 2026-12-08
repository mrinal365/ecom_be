// Configs
import env from '../config/env.js';
import logger from '../config/logger.js';

// Constants
import { HTTP_STATUS, ERROR_CODES, MESSAGES, PG_CODES } from '../constants/index.js';

// Utils
import ApiError from '../utils/ApiError.js';

const notFoundHandler = (req, res, next) => {
  next(
    new ApiError(
      HTTP_STATUS.NOT_FOUND,
      MESSAGES.GENERAL.ROUTE_NOT_FOUND(req.method, req.originalUrl),
      ERROR_CODES.ROUTE_NOT_FOUND,
      null,
    ),
  );
};

const mapPostgresError = (err) => {
  if (!err || !err.code) return null;

  switch (err.code) {
    case PG_CODES.UNIQUE_VIOLATION:
      return new ApiError(
        HTTP_STATUS.CONFLICT,
        MESSAGES.DB.DUPLICATE_RESOURCE,
        ERROR_CODES.DUPLICATE_RESOURCE,
        err.detail || null,
      );
    case PG_CODES.FOREIGN_KEY_VIOLATION:
      return new ApiError(
        HTTP_STATUS.BAD_REQUEST,
        MESSAGES.DB.FOREIGN_KEY_VIOLATION,
        ERROR_CODES.FOREIGN_KEY_VIOLATION,
        err.detail || null,
      );
    case PG_CODES.INVALID_TEXT_REPRESENTATION:
      return new ApiError(
        HTTP_STATUS.BAD_REQUEST,
        MESSAGES.GENERAL.INVALID_INPUT,
        ERROR_CODES.INVALID_INPUT,
        err.message || null,
      );
    case PG_CODES.NOT_NULL_VIOLATION:
      return new ApiError(
        HTTP_STATUS.BAD_REQUEST,
        MESSAGES.DB.MISSING_REQUIRED_FIELD,
        ERROR_CODES.NULL_VIOLATION,
        err.column ? { column: err.column } : null,
      );
    default:
      return null;
  }
};

const errorHandler = (err, req, res, _next) => {
  let normalized = err;

  if (err instanceof SyntaxError && err.status === HTTP_STATUS.BAD_REQUEST && 'body' in err) {
    normalized = new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      MESSAGES.GENERAL.INVALID_JSON,
      ERROR_CODES.INVALID_JSON,
      null,
    );
  } else if (!(err instanceof ApiError)) {
    const pgMapped = mapPostgresError(err);
    normalized =
      pgMapped ||
      new ApiError(
        err.statusCode || err.status || HTTP_STATUS.INTERNAL_SERVER_ERROR,
        err.message || MESSAGES.GENERAL.INTERNAL_ERROR,
        err.code || ERROR_CODES.INTERNAL_ERROR,
        env.isProd ? null : err.details ?? null,
      );
  }

  if (normalized.statusCode >= HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    logger.error(`[${req.requestId || '-'}] ${err?.stack || err?.message || err}`);
  }

  return res.status(normalized.statusCode).json({
    success: false,
    message: normalized.message,
    error: {
      code: normalized.code,
      details: normalized.details ?? null,
    },
  });
};

export {
  notFoundHandler,
  errorHandler,
};
