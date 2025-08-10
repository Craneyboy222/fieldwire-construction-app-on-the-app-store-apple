import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validationResult, checkSchema } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Order, OrderStatus } from '../types/orderTypes';
import { logger } from '../utils/logger';

// Initialize PostgreSQL connection pool
const pool = new Pool({
  user: 'your_db_user',
  host: 'your_db_host',
  database: 'your_db_name',
  password: 'your_db_password',
  port: 5432,
});

// Middleware for request validation
export const orderValidation = checkSchema({
  customerId: {
    in: ['body'],
    isInt: true,
    errorMessage: 'Customer ID must be an integer',
  },
  items: {
    in: ['body'],
    isArray: true,
    errorMessage: 'Items must be an array',
  },
  status: {
    in: ['body'],
    custom: {
      options: (value) => Object.values(OrderStatus).includes(value),
    },
    errorMessage: 'Invalid order status',
  },
});

// Authentication middleware
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Access token is missing or invalid' });
  }
  jwt.verify(token, 'your_jwt_secret', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Access token is invalid' });
    }
    req.user = user;
    next();
  });
};

// Order service functions
export const createOrder = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { customerId, items, status } = req.body;

  try {
    const client = await pool.connect();
    const result = await client.query(
      'INSERT INTO orders (customer_id, items, status) VALUES ($1, $2, $3) RETURNING *',
      [customerId, JSON.stringify(items), status]
    );
    client.release();

    logger.info('Order created successfully', { orderId: result.rows[0].id });
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Error creating order', { error });
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getOrder = async (req: Request, res: Response) => {
  const orderId = parseInt(req.params.id, 10);

  if (isNaN(orderId)) {
    return res.status(400).json({ message: 'Invalid order ID' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM orders WHERE id = $1', [orderId]);
    client.release();

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error('Error retrieving order', { error });
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  const orderId = parseInt(req.params.id, 10);

  if (isNaN(orderId)) {
    return res.status(400).json({ message: 'Invalid order ID' });
  }

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { items, status } = req.body;

  try {
    const client = await pool.connect();
    const result = await client.query(
      'UPDATE orders SET items = $1, status = $2 WHERE id = $3 RETURNING *',
      [JSON.stringify(items), status, orderId]
    );
    client.release();

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    logger.info('Order updated successfully', { orderId });
    res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error('Error updating order', { error });
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  const orderId = parseInt(req.params.id, 10);

  if (isNaN(orderId)) {
    return res.status(400).json({ message: 'Invalid order ID' });
  }

  try {
    const client = await pool.connect();
    const result = await client.query('DELETE FROM orders WHERE id = $1 RETURNING *', [orderId]);
    client.release();

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    logger.info('Order deleted successfully', { orderId });
    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    logger.error('Error deleting order', { error });
    res.status(500).json({ message: 'Internal server error' });
  }
};
