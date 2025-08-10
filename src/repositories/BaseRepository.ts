import { Pool } from 'pg';

export class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  // Common methods for all repositories can be implemented here
  // E.g., transaction management, connection handling, etc.
}