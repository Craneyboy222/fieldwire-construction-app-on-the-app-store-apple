import { Pool } from 'pg';
import { Category } from '../models/Category';

export class CategoryRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findAll(): Promise<Category[]> {
    try {
      const result = await this.pool.query('SELECT * FROM categories');
      return result.rows;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error('Database error');
    }
  }

  async create(category: Category): Promise<Category> {
    try {
      const result = await this.pool.query(
        'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *',
        [category.name, category.description]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for update and delete can be added here
}