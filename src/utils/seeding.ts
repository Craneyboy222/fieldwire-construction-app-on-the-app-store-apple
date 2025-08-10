import { query } from './database';

export const seedDatabase = async () => {
  try {
    await query(`INSERT INTO users (username, email, password_hash, role) VALUES
      ('admin', 'admin@example.com', 'hashed_password', 'admin'),
      ('user', 'user@example.com', 'hashed_password', 'user')
    ON CONFLICT DO NOTHING;`);
    console.log('Database seeding completed.');
  } catch (err) {
    console.error('Seeding error:', err);
    throw err;
  }
};