import { getRepository } from 'typeorm';
import { Project } from '../entities/Project';
import { logger } from '../utils/logger';

class AnalyticsService {
    async getProjectAnalytics(projectId: number) {
        try {
            const projectRepository = getRepository(Project);
            const project = await projectRepository.findOne(projectId);
            if (!project) throw new Error('Project not found');
            // Example analytics logic
            const analyticsData = {
                tasksCompleted: 10,
                tasksPending: 5
            };
            return analyticsData;
        } catch (error) {
            logger.error('Error fetching project analytics', error);
            throw error;
        }
    }
}

export const analyticsService = new AnalyticsService();