import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Pool } from 'pg';
import { logger } from '../utils/logger';
import { CustomError } from '../utils/customError';
import { authenticate, authorize } from '../middleware/auth';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10),
});

// Type definitions
interface Project {
  id: number;
  name: string;
  description: string;
  start_date: Date;
  end_date: Date;
  status: string;
}

// Middleware for request validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get all projects
export const getAllProjects = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM projects ORDER BY start_date');
    res.status(200).json(result.rows);
  } catch (error) {
    logger.error('Error fetching projects', error);
    next(new CustomError('Could not fetch projects', 500));
  }
};

// Create a new project
export const createProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, description, start_date, end_date, status } = req.body;
    const result = await pool.query(
      'INSERT INTO projects (name, description, start_date, end_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, description, start_date, end_date, status]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Error creating project', error);
    next(new CustomError('Could not create project', 500));
  }
};

// Update a project
export const updateProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { name, description, start_date, end_date, status } = req.body;
    const result = await pool.query(
      'UPDATE projects SET name = $1, description = $2, start_date = $3, end_date = $4, status = $5 WHERE id = $6 RETURNING *',
      [name, description, start_date, end_date, status, parseInt(id, 10)]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error('Error updating project', error);
    next(new CustomError('Could not update project', 500));
  }
};

// Delete a project
export const deleteProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM projects WHERE id = $1 RETURNING *', [parseInt(id, 10)]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    logger.error('Error deleting project', error);
    next(new CustomError('Could not delete project', 500));
  }
};

// Ensure authentication and authorization
export const projectRoutes = (app: Express) => {
  app.get('/api/projects', authenticate, authorize(['admin', 'user']), getAllProjects);
  app.post('/api/projects', authenticate, authorize(['admin']), validateRequest, createProject);
  app.put('/api/projects/:id', authenticate, authorize(['admin']), validateRequest, updateProject);
  app.delete('/api/projects/:id', authenticate, authorize(['admin']), deleteProject);
};