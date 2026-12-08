// Node built-in modules
import crypto from 'crypto';

// Configs
import logger from '../config/logger.js';

/**
 * Assigns a unique X-Request-Id and logs method, path, status code, and duration.
 */
const requestMiddleware = (req, res, next) => {
  const requestId = req.headers['x-request-id'] || crypto.randomUUID();
  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  const start = process.hrtime.bigint();

  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
    logger.info(
      `[${requestId}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs.toFixed(2)}ms)`,
    );
  });

  next();
};

export default requestMiddleware;
