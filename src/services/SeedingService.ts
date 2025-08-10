import DatabaseService from './DatabaseService';

class SeedingService {
  async seed() {
    const users = [
      { username: 'admin', email: 'admin@example.com', password_hash: 'hashedpassword', role: 'admin' }
    ];
    for (const user of users) {
      await DatabaseService.query('INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4)', [user.username, user.email, user.password_hash, user.role]);
    }
    console.log('Seeding completed successfully.');
  }
}

export default new SeedingService();