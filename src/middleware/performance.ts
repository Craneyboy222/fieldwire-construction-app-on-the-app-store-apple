import express from 'express';
import compression from 'compression';
import { cacheMiddleware } from '../services/cache';

const app = express();

// Use Gzip compression
app.use(compression());

// Use Redis caching
app.use(cacheMiddleware);

// Performance monitoring middleware
app.use((req, res, next) => {
  const startHrTime = process.hrtime();
  res.on('finish', () => {
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = elapsedHrTime[0] * 1000 + elapsedHrTime[1] / 1e6;
    console.log(`Request to ${req.path} took ${elapsedTimeInMs}ms`);
  });
  next();
});