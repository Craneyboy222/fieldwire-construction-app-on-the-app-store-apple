import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const createTestProject = async () => {
  const result = await pool.query("INSERT INTO projects (name, description, start_date, end_date, status) VALUES ('Test Project', 'Description', '2023-01-01', '2023-12-31', 'active') RETURNING *;");
  return result.rows[0];
};