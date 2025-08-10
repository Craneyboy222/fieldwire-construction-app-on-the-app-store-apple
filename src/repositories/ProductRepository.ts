import { Pool } from 'pg';
import { Product } from '../models/Product';

export class ProductRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findAll(): Promise<Product[]> {
    try {
      const result = await this.pool.query('SELECT * FROM products');
      return result.rows;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Database error');
    }
  }

  async create(product: Product): Promise<Product> {
    try {
      const result = await this.pool.query(
        'INSERT INTO products (name, description, price, category_id) VALUES ($1, $2, $3, $4) RETURNING *',
        [product.name, product.description, product.price, product.category_id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for update and delete can be added here
}