import { Pool } from 'pg';

let pool: Pool;

export const initDatabase = () => {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });
  }
  return pool;
};

export const closeDatabase = async () => {
  if (pool) {
    await pool.end();
  }
};