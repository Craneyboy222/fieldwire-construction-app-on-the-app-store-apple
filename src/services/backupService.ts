import { exec } from 'child_process';

class BackupService {
  async backupDatabase() {
    exec('pg_dump $DATABASE_URL > backup.sql', (err, stdout, stderr) => {
      if (err) {
        console.error('Backup error: ', stderr);
      } else {
        console.log('Database backup completed successfully.');
      }
    });
  }
}

export default new BackupService();