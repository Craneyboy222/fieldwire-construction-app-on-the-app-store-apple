import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/auth';
import { getProjects, createProject, updateProject, deleteProject } from '../controllers/projectController';
import { getUsers, createUser, updateUser, deleteUser } from '../controllers/userController';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error(`Validation errors: ${JSON.stringify(errors.array())}`);
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin authentication middleware
router.use(verifyAdminToken);

// Project management routes
router.get('/projects', async (req: Request, res: Response) => {
  try {
    const projects = await getProjects();
    res.status(200).json(projects);
  } catch (error) {
    logger.error(`Failed to retrieve projects: ${error.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/projects', 
  body('name').isString().notEmpty(),
  body('description').isString(),
  body('start_date').isDate(),
  body('end_date').isDate(),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const project = await createProject(req.body);
      res.status(201).json(project);
    } catch (error) {
      logger.error(`Failed to create project: ${error.message}`);
      res.status(500).json({ error: 'Internal server error' });
    }
});

router.put('/projects/:id',
  param('id').isInt(),
  body('name').optional().isString(),
  body('description').optional().isString(),
  body('start_date').optional().isDate(),
  body('end_date').optional().isDate(),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const project = await updateProject(req.params.id, req.body);
      res.status(200).json(project);
    } catch (error) {
      logger.error(`Failed to update project: ${error.message}`);
      res.status(500).json({ error: 'Internal server error' });
    }
});

router.delete('/projects/:id',
  param('id').isInt(),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      await deleteProject(req.params.id);
      res.status(204).send();
    } catch (error) {
      logger.error(`Failed to delete project: ${error.message}`);
      res.status(500).json({ error: 'Internal server error' });
    }
});

// User management routes
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await getUsers();
    res.status(200).json(users);
  } catch (error) {
    logger.error(`Failed to retrieve users: ${error.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/users',
  body('username').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 }),
  body('role').isString().notEmpty(),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const user = await createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      logger.error(`Failed to create user: ${error.message}`);
      res.status(500).json({ error: 'Internal server error' });
    }
});

router.put('/users/:id',
  param('id').isInt(),
  body('username').optional().isString(),
  body('email').optional().isEmail(),
  body('role').optional().isString(),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const user = await updateUser(req.params.id, req.body);
      res.status(200).json(user);
    } catch (error) {
      logger.error(`Failed to update user: ${error.message}`);
      res.status(500).json({ error: 'Internal server error' });
    }
});

router.delete('/users/:id',
  param('id').isInt(),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      await deleteUser(req.params.id);
      res.status(204).send();
    } catch (error) {
      logger.error(`Failed to delete user: ${error.message}`);
      res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;