import express from 'express';
import projectRoutes from './projects';
import taskRoutes from './tasks';
import userRoutes from './users';

const router = express.Router();

router.use('/projects', projectRoutes);
router.use('/tasks', taskRoutes);
router.use('/users', userRoutes);

export default router;