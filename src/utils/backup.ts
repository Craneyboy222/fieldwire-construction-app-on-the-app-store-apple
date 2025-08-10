import { exec } from 'child_process';

export const backupDatabase = async (backupPath: string) => {
  const command = `pg_dump ${process.env.DATABASE_URL} > ${backupPath}`;
  exec(command, (err, stdout, stderr) => {
    if (err) {
      console.error('Backup error:', err);
      throw err;
    }
    console.log('Database backup completed:', stdout || stderr);
  });
};