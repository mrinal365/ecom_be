// Configs
import env from './config/env.js';
import logger from './config/logger.js';
import { pool, ensureDatabaseExists, testConnection } from './config/db.js';

// App
import app from './app.js';

let server;

const startServer = async () => {
  try {
    await ensureDatabaseExists();
    const dbInfo = await testConnection();
    logger.info(`[PostgreSQL] Connected to "${dbInfo.db}" at ${env.db.host}:${env.db.port}`);
  } catch (err) {
    logger.warn(`[PostgreSQL] Connection check failed: ${err.message}`);
  }

  server = app.listen(env.port, () => {
    logger.info(`[Server] Running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
};

const shutdown = async (signal) => {
  logger.info(`[Server] Received ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  } else {
    await pool.end();
    process.exit(0);
  }
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
