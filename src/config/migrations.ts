import { Client } from 'pg';
import path from 'path';
import { migrate } from 'postgres-migrations';

const runMigrations = async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await migrate({ client }, path.resolve(__dirname, 'migrations'));
  } finally {
    await client.end();
  }
};

export default runMigrations;