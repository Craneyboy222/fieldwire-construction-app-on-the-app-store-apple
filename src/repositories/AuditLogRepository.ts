import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';

export class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async logAction(auditLog: AuditLog): Promise<void> {
    try {
      await this.pool.query(
        'INSERT INTO audit_logs (user_id, action, timestamp) VALUES ($1, $2, $3)',
        [auditLog.user_id, auditLog.action, auditLog.timestamp]
      );
    } catch (error) {
      console.error('Error logging audit action:', error);
      throw new Error('Database error');
    }
  }

  async findAll(): Promise<AuditLog[]> {
    try {
      const result = await this.pool.query('SELECT * FROM audit_logs');
      return result.rows;
    } catch (error) {
      console.error('Error fetching audit logs:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for filtering and retrieving logs
}