import { Pool } from 'pg';

// Database connection pooling
const pool = new Pool({
  max: 20, // Increase pool size
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const query = (text, params) => pool.query(text, params);

// Indexing for performance optimization
export const createIndexes = async () => {
  await query('CREATE INDEX IF NOT EXISTS idx_tasks_project_id ON tasks(project_id);');
  await query('CREATE INDEX IF NOT EXISTS idx_documents_project_id ON documents(project_id);');
  await query('CREATE INDEX IF NOT EXISTS idx_messages_project_id ON messages(project_id);');
};

createIndexes();