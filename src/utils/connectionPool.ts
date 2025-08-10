import { Pool } from 'pg';
import { logError } from './logging';

let pool: Pool;

export function initializePool(): Pool {
  if (!pool) {
    pool = new Pool({
      max: 20, // Connection pool size
      connectionTimeoutMillis: 2000,
      idleTimeoutMillis: 30000
    });
    pool.on('error', (err) => logError('Unexpected error on idle client', err));
  }
  return pool;
}

export function getPool(): Pool {
  if (!pool) {
    throw new Error('Connection pool not initialized');
  }
  return pool;
}
