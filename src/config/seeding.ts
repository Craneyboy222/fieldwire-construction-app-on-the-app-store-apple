import pool from './database';

const seedDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Insert seed data
    await client.query("INSERT INTO users (username, email, password_hash, role) VALUES ('admin', 'admin@example.com', 'hashedpassword', 'admin');");
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

export default seedDatabase;