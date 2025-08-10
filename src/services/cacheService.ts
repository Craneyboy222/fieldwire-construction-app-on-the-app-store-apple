import Redis from 'ioredis';
import { logger } from '../utils/logger';

class CacheService {
    private client: Redis.Redis;

    constructor() {
        this.client = new Redis();
    }

    async set(key: string, value: string) {
        try {
            await this.client.set(key, value);
        } catch (error) {
            logger.error('Error setting cache', error);
        }
    }

    async get(key: string): Promise<string | null> {
        try {
            return await this.client.get(key);
        } catch (error) {
            logger.error('Error getting cache', error);
            return null;
        }
    }
}

export const cacheService = new CacheService();