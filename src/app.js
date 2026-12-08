// External packages
import express from 'express';

// Configs
import corsMiddleware from './config/cors.js';
import { testConnection } from './config/db.js';

// Constants
import { APP_CONFIG, MESSAGES } from './constants/index.js';

// Middlewares
import requestMiddleware from './middlewares/request.middleware.js';
import responseMiddleware from './middlewares/response.middleware.js';
import { notFoundHandler, errorHandler } from './middlewares/error.middleware.js';

// Utils
import asyncHandler from './utils/asyncHandler.js';

const app = express();

// Security & CORS
app.use(corsMiddleware);

// Body parsers
app.use(express.json({ limit: APP_CONFIG.JSON_LIMIT }));
app.use(express.urlencoded({ extended: APP_CONFIG.URLENCODED_EXTENDED, limit: APP_CONFIG.URLENCODED_LIMIT }));

// Request ID, logging & standardized response helpers
app.use(requestMiddleware);
app.use(responseMiddleware);

// Root & Health routes
app.get('/', (req, res) => {
  return res.success({ service: 'ecom_be' }, MESSAGES.GENERAL.API_RUNNING);
});

app.get(
  '/health',
  asyncHandler(async (req, res) => {
    const dbInfo = await testConnection();
    return res.success(
      {
        status: 'ok',
        uptime: process.uptime(),
        database: dbInfo.db,
        timestamp: dbInfo.now,
      },
      MESSAGES.GENERAL.HEALTHY,
    );
  }),
);

// 404 & Global error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
