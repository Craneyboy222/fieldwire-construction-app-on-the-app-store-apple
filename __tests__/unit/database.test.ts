import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

describe('Database Unit Tests', () => {
  afterAll(() => pool.end());

  test('should create a project', async () => {
    const result = await pool.query("INSERT INTO projects (name, description, start_date, end_date, status) VALUES ('Test Project', 'Description', '2023-01-01', '2023-12-31', 'active') RETURNING id;");
    expect(result.rows[0].id).toBeDefined();
  });

  test('should retrieve all projects', async () => {
    const result = await pool.query('SELECT * FROM projects;');
    expect(result.rows.length).toBeGreaterThan(0);
  });

  test('should update a project', async () => {
    const result = await pool.query("UPDATE projects SET name = 'Updated Project' WHERE id = 1 RETURNING name;");
    expect(result.rows[0].name).toBe('Updated Project');
  });

  test('should delete a project', async () => {
    const result = await pool.query('DELETE FROM projects WHERE id = 1 RETURNING id;');
    expect(result.rows[0].id).toBe(1);
  });
});