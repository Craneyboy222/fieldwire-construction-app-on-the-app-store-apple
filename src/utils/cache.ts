import NodeCache from 'node-cache';
import { Logger } from './logger';

const cache = new NodeCache();

export function setCache(key: string, value: any, ttl: number): void {
  try {
    cache.set(key, value, ttl);
    Logger.info(`Cache set for key: ${key}`);
  } catch (error) {
    Logger.error(`Error setting cache for key: ${key}`, error);
    throw error;
  }
}

export function getCache<T>(key: string): T | null {
  try {
    const value = cache.get<T>(key);
    Logger.info(`Cache retrieved for key: ${key}`);
    return value || null;
  } catch (error) {
    Logger.error(`Error retrieving cache for key: ${key}`, error);
    throw error;
  }
}

export function clearCache(key: string): void {
  try {
    cache.del(key);
    Logger.info(`Cache cleared for key: ${key}`);
  } catch (error) {
    Logger.error(`Error clearing cache for key: ${key}`, error);
    throw error;
  }
}