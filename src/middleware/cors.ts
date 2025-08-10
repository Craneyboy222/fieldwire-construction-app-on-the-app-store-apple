import cors from 'cors';
import { Application } from 'express';

export const configureCors = (app: Application) => {
  app.use(cors({
    origin: 'https://your-allowed-origin.com',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));
};