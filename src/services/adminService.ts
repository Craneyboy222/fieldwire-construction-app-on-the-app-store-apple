import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';
import { User } from '../entities/User';
import { logger } from '../utils/logger';

class AdminService {
    async getAllUsers(req: Request, res: Response, next: NextFunction) {
        try {
            const userRepository = getRepository(User);
            const users = await userRepository.find();
            res.json(users);
        } catch (error) {
            logger.error('Error fetching users', error);
            next(error);
        }
    }

    async updateUserRole(req: Request, res: Response, next: NextFunction) {
        try {
            const { userId, role } = req.body;
            const userRepository = getRepository(User);
            await userRepository.update(userId, { role });
            res.status(200).send('User role updated');
        } catch (error) {
            logger.error('Error updating user role', error);
            next(error);
        }
    }
}

export const adminService = new AdminService();