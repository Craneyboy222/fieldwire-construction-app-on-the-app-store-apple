import fs from 'fs';
import path from 'path';
import DatabaseService from './DatabaseService';

class MigrationService {
  private migrationsPath: string = path.join(__dirname, '../migrations');

  async runMigrations() {
    const files = fs.readdirSync(this.migrationsPath);
    for (const file of files) {
      const sql = fs.readFileSync(path.join(this.migrationsPath, file)).toString();
      await DatabaseService.query(sql);
      console.log(`Migration ${file} executed successfully.`);
    }
  }
}

export default new MigrationService();