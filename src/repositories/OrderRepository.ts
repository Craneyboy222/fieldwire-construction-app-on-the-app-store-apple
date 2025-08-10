import { Pool } from 'pg';
import { Order } from '../models/Order';

export class OrderRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findByUserId(userId: number): Promise<Order[]> {
    try {
      const result = await this.pool.query('SELECT * FROM orders WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching orders by user ID:', error);
      throw new Error('Database error');
    }
  }

  async create(order: Order): Promise<Order> {
    try {
      const result = await this.pool.query(
        'INSERT INTO orders (user_id, total_amount, status) VALUES ($1, $2, $3) RETURNING *',
        [order.user_id, order.total_amount, order.status]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for update and delete can be added here
}