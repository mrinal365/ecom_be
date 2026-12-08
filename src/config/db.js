// External packages
import pg from 'pg';

// Internal configs
import env from './env.js';
import logger from './logger.js';

const { Pool, Client } = pg;

const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  database: env.db.database,
  user: env.db.user,
  password: env.db.password,
  max: env.db.max,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  ssl: env.db.ssl ? { rejectUnauthorized: false } : false,
});

pool.on('error', (err) => {
  logger.error(`[PostgreSQL Pool Error] ${err.message}`);
});

/**
 * Execute a parameterized SQL query using the shared pool.
 */
const query = (text, params) => pool.query(text, params);

/**
 * Ensures the target database exists; creates it via the `postgres` maintenance DB if missing.
 */
const ensureDatabaseExists = async () => {
  const dbName = env.db.database;
  if (!/^[a-zA-Z0-9_]+$/.test(dbName)) {
    throw new Error(`Invalid database name: "${dbName}". Only letters, numbers, and underscores are allowed.`);
  }

  const adminClient = new Client({
    host: env.db.host,
    port: env.db.port,
    database: 'postgres',
    user: env.db.user,
    password: env.db.password,
    ssl: env.db.ssl ? { rejectUnauthorized: false } : false,
  });

  await adminClient.connect();
  try {
    const existsRes = await adminClient.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [dbName],
    );
    if (existsRes.rowCount === 0) {
      await adminClient.query(`CREATE DATABASE "${dbName}"`);
      logger.info(`[PostgreSQL] Created database "${dbName}"`);
    }
  } finally {
    await adminClient.end();
  }
};

/**
 * Verify PostgreSQL connectivity on startup or health checks.
 */
const testConnection = async () => {
  const client = await pool.connect();
  try {
    const res = await client.query('SELECT NOW() AS now, current_database() AS db');
    return res.rows[0];
  } finally {
    client.release();
  }
};

export {
  pool,
  query,
  ensureDatabaseExists,
  testConnection,
};
