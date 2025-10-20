import pkg from 'pg';
const { Pool } = pkg;

// Read DB connection details from environment variables for security.
// Provide sensible defaults for local development where appropriate.
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'db.nhiygqyzxmkqrsljkmbh.supabase.co',
  database: process.env.DB_NAME || 'postgres',
  password: process.env.DB_PASSWORD || 'Gamage1234',
  port: Number(process.env.DB_PORT) || 5432,
  ssl: { rejectUnauthorized: false },
  // Fail fast if DB is unreachable
  connectionTimeoutMillis: Number(process.env.DB_CONN_TIMEOUT) || 5000,
  idleTimeoutMillis: Number(process.env.DB_IDLE_TIMEOUT) || 10000
});

export default pool;