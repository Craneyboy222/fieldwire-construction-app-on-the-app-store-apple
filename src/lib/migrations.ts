import path from 'path';
import fs from 'fs';

export const getMigrations = (): string[] => {
  const migrationsPath = path.join(__dirname, '../migrations');
  return fs.readdirSync(migrationsPath).filter(file => file.endsWith('.sql'));
};

export const applyMigration = (migrationFile: string, queryFunction: (query: string) => Promise<any>) => {
  const sql = fs.readFileSync(migrationFile).toString();
  return queryFunction(sql);
};