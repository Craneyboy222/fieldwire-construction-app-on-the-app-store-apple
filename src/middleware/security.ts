import helmet from 'helmet';
import xssClean from 'xss-clean';
import { Application } from 'express';

export const applySecurityMiddleware = (app: Application) => {
  app.use(helmet());
  app.use(xssClean());
};