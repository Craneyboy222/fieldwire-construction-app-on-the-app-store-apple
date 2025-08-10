import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { hash, compare } from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { authenticateToken, authorizeRole } from '../middleware/auth';

const router = express.Router();
const pool = new Pool(); // Assumes you have set up your database connection

// Utility function to handle errors
const handleErrors = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Request validation
const validateUser = [
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 }),
  body('role').isIn(['user', 'admin']),
];

// Create a new user
router.post('/', validateUser, handleErrors(async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, email, password, role } = req.body;
  const passwordHash = await hash(password, 10);

  const result = await pool.query(
    'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id',
    [username, email, passwordHash, role]
  );

  res.status(201).json({ userId: result.rows[0].id });
}));

// Retrieve all users
router.get('/', authenticateToken, authorizeRole(['admin']), handleErrors(async (req: Request, res: Response) => {
  const result = await pool.query('SELECT id, username, email, role FROM users');
  res.json(result.rows);
}));

// Retrieve user details
router.get('/:id', param('id').isInt(), authenticateToken, handleErrors(async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const userId = parseInt(req.params.id, 10);
  const result = await pool.query('SELECT id, username, email, role FROM users WHERE id = $1', [userId]);

  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json(result.rows[0]);
}));

// Update user
router.put('/:id', param('id').isInt(), validateUser, authenticateToken, authorizeRole(['admin']), handleErrors(async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const userId = parseInt(req.params.id, 10);
  const { username, email, password, role } = req.body;
  const passwordHash = await hash(password, 10);

  const result = await pool.query(
    'UPDATE users SET username = $1, email = $2, password_hash = $3, role = $4 WHERE id = $5 RETURNING id',
    [username, email, passwordHash, role, userId]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ userId: result.rows[0].id });
}));

// Delete user
router.delete('/:id', param('id').isInt(), authenticateToken, authorizeRole(['admin']), handleErrors(async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const userId = parseInt(req.params.id, 10);
  const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [userId]);

  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ userId: result.rows[0].id });
}));

export default router;
