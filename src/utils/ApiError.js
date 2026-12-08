import { HTTP_STATUS, ERROR_CODES, MESSAGES } from '../constants/index.js';

/**
 * Standardized application error carrying HTTP status, machine code, and optional details.
 */
class ApiError extends Error {
  constructor(
    statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    message = MESSAGES.GENERAL.INTERNAL_ERROR,
    code = ERROR_CODES.INTERNAL_ERROR,
    details = null,
  ) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details ?? null;
    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;
