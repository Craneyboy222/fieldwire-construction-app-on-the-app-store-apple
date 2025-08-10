import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import AuthService from '../services/authService';

class AuthController {
  async login(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const token = await AuthService.login(req.body.email, req.body.password);
      if (!token) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      return res.status(200).json({ token });
    } catch (error) {
      console.error('Error during login:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async register(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await AuthService.register(req.body);
      return res.status(201).json(user);
    } catch (error) {
      console.error('Error during registration:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export default new AuthController();