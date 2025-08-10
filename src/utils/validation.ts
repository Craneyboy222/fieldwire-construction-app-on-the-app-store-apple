import { body, param, validationResult } from 'express-validator';

export const validateProject = [
  body('name').isString().isLength({ min: 1 }).withMessage('Project name is required'),
  body('start_date').isISO8601().toDate().withMessage('Start date must be a valid date'),
  body('end_date').isISO8601().toDate().withMessage('End date must be a valid date'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export const validateUser = [
  body('username').isString().isLength({ min: 3 }).withMessage('Username is required and must be at least 3 characters'),
  body('email').isEmail().withMessage('Must be a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
