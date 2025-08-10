import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  await pool.query('TRUNCATE TABLE projects, tasks, users, documents, messages RESTART IDENTITY CASCADE;');
});

afterAll(() => pool.end());