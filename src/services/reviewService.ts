import { Request, Response } from 'express';
import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export const getAllReviews = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM reviews');
    res.json(result.rows);
  } catch (err) {
    logger.error('Error fetching reviews', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createReview = async (req: Request, res: Response) => {
  const { userId, productId, rating, comment } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, productId, rating, comment]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    logger.error('Error creating review', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};