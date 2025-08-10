import Queue from 'bull';
import { logger } from '../utils/logger';

class QueueService {
    private jobQueue: Queue.Queue;

    constructor() {
        this.jobQueue = new Queue('jobQueue');
        this.processJobs();
    }

    async addJob(data: any) {
        try {
            await this.jobQueue.add(data);
        } catch (error) {
            logger.error('Error adding job to queue', error);
        }
    }

    private processJobs() {
        this.jobQueue.process(async (job) => {
            try {
                // Process job logic
                logger.info('Job processed successfully', job.data);
            } catch (error) {
                logger.error('Error processing job', error);
            }
        });
    }
}

export const queueService = new QueueService();