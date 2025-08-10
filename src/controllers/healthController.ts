import { Request, Response } from 'express';

class HealthController {
  healthCheck(req: Request, res: Response): Response {
    return res.status(200).json({ status: 'OK' });
  }
}

export default new HealthController();