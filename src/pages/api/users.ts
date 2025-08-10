import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!verifyToken(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  switch (req.method) {
    case 'GET':
      // Retrieve all users - This would be replaced with a database call
      return res.status(200).json([{ id: 1, username: 'JohnDoe', email: 'john@example.com' }]);
    case 'POST':
      // Create a new user
      const { username, email, password } = req.body;
      if (!username || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      // Here, you would normally create the user in the database
      return res.status(201).json({ message: 'User created' });
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}