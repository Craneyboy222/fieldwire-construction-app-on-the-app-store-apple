import { Pool } from 'pg';
import { Notification } from '../models/Notification';

export class NotificationRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findByUserId(userId: number): Promise<Notification[]> {
    try {
      const result = await this.pool.query('SELECT * FROM notifications WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching notifications by user ID:', error);
      throw new Error('Database error');
    }
  }

  async create(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO notifications (user_id, content, read) VALUES ($1, $2, $3) RETURNING *',
        [notification.user_id, notification.content, notification.read]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for update and delete can be added here
}