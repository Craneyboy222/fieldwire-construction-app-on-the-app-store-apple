import { Pool } from 'pg';
import { Review } from '../models/Review';

export class ReviewRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findByProductId(productId: number): Promise<Review[]> {
    try {
      const result = await this.pool.query('SELECT * FROM reviews WHERE product_id = $1', [productId]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching reviews by product ID:', error);
      throw new Error('Database error');
    }
  }

  async create(review: Review): Promise<Review> {
    try {
      const result = await this.pool.query(
        'INSERT INTO reviews (product_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
        [review.product_id, review.user_id, review.rating, review.comment]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for update and delete can be added here
}