import { body, param } from 'express-validator';

export const projectValidationRules = [
  body('name').isString().withMessage('Name must be a string'),
  body('description').isString().optional(),
  body('start_date').isDate().withMessage('Start date must be a valid date'),
  body('end_date').isDate().optional(),
  body('status').isIn(['planned', 'in-progress', 'completed']).withMessage('Invalid status value')
];

export const userValidationRules = [
  body('username').isString().withMessage('Username must be a string'),
  body('email').isEmail().withMessage('Invalid email address'),
  body('password_hash').isString().withMessage('Password must be a string')
];