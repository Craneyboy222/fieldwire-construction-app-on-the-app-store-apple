import { query } from './database';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE,
      run_on TIMESTAMP NOT NULL DEFAULT now()
    );`);
    console.log('Migrations table ensured.');
    // Add migration logic here
  } catch (err) {
    console.error('Migration error:', err);
    throw err;
  }
};