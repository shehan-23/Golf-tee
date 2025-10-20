// backend/test-db.js
import dotenv from 'dotenv';
import pkg from 'pg';
dotenv.config();
const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST,
  database: process.env.DB_NAME || 'postgres',
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT) || 5432,
  ssl: { rejectUnauthorized: false },
  connectionTimeoutMillis: 5000
});

(async () => {
  try {
    console.log('Trying to connect to DB:', pool.options.host, pool.options.port);
    const client = await pool.connect();
    console.log('Connected to DB successfully');
    client.release();
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('DB connection failed:', err);
    process.exit(1);
  }
})();