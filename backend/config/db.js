import pkg from 'pg';
const { Pool } = pkg;

// Read DB connection details from environment variables for security.
// Provide sensible defaults for local development where appropriate.
const pool = new Pool({
  // Use env vars where possible. Defaults below are safe for local development only.
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'postgres',
  // Do NOT provide a plaintext password fallback. Leave undefined unless explicitly set.
  password: process.env.DB_PASSWORD || undefined,
  port: Number(process.env.DB_PORT) || 5432,
  // Enable SSL only for hosted providers (simple heuristic)
  ssl: process.env.DB_HOST && process.env.DB_HOST.includes('supabase.co') ? { rejectUnauthorized: false } : false,
  // Fail fast if DB is unreachable
  connectionTimeoutMillis: Number(process.env.DB_CONN_TIMEOUT) || 5000,
  idleTimeoutMillis: Number(process.env.DB_IDLE_TIMEOUT) || 10000
});

// In production, require a DB password to be set explicitly
if (process.env.NODE_ENV === 'production' && !process.env.DB_PASSWORD) {
  console.error('FATAL: DB_PASSWORD must be set in production environment');
  throw new Error('DB_PASSWORD is required in production');
}

export default pool;