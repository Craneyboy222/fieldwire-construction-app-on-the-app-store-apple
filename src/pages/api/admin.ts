import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken, isAdmin } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!verifyToken(req) || !isAdmin(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  switch (req.method) {
    case 'GET':
      // Admin-specific actions
      return res.status(200).json({ message: 'Admin action executed' });
    default:
      res.setHeader('Allow', ['GET']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}