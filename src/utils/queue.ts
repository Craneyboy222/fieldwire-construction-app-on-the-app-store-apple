import { Queue, Worker, Job } from 'bull';
import { Logger } from './logger';

const queue = new Queue('taskQueue');

queue.on('error', (error) => {
  Logger.error('Queue error:', error);
});

export function addJob(data: any): Promise<Job<any>> {
  return queue.add(data).catch((error) => {
    Logger.error('Error adding job to queue:', error);
    throw error;
  });
}

export function processQueue(concurrency: number, processor: (job: Job<any>) => Promise<void>): void {
  const worker = new Worker('taskQueue', async (job) => {
    try {
      await processor(job);
      Logger.info(`Job processed: ${job.id}`);
    } catch (error) {
      Logger.error(`Error processing job: ${job.id}`, error);
      throw error;
    }
  }, { concurrency });

  worker.on('failed', (job, error) => {
    Logger.error(`Job failed: ${job.id}`, error);
  });
}