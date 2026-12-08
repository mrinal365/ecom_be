import 'dotenv/config';

const parseOrigins = (raw) => {
  if (!raw) return ['http://localhost:3000'];
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  serviceName: process.env.SERVICE_NAME || 'ecom_be',
  logLevel: process.env.LOG_LEVEL || 'info',
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'ecom_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    ssl: process.env.DB_SSL === 'true',
    max: Number(process.env.DB_POOL_MAX) || 10,
  },
};

export default env;
