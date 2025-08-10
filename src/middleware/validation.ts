import { Request, Response, NextFunction } from 'express';

export const validateProject = (req: Request, res: Response, next: NextFunction) => {
  // Validate project data
  next();
};

export const validateTask = (req: Request, res: Response, next: NextFunction) => {
  // Validate task data
  next();
};

export const validateUser = (req: Request, res: Response, next: NextFunction) => {
  // Validate user data
  next();
};