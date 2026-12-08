// External packages
import cors from 'cors';

// Configs
import env from './env.js';

// Constants
import { HTTP_STATUS, ERROR_CODES, MESSAGES } from '../constants/index.js';

// Utils
import ApiError from '../utils/ApiError.js';

const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser tools (curl, Postman, server-to-server) with no Origin header
    if (!origin) {
      return callback(null, true);
    }
    if (env.corsOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(
      new ApiError(
        HTTP_STATUS.FORBIDDEN,
        MESSAGES.GENERAL.CORS_NOT_ALLOWED(origin),
        ERROR_CODES.CORS_NOT_ALLOWED,
      ),
    );
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
  exposedHeaders: ['X-Request-Id'],
};

export default cors(corsOptions);
