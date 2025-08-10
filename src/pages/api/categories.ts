import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!verifyToken(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  switch (req.method) {
    case 'GET':
      // Retrieve all categories - This would be replaced with a database call
      return res.status(200).json([{ id: 1, name: 'Category A' }]);
    case 'POST':
      // Create a new category
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ error: 'Name is required' });
      }
      // Here, you would normally create the category in the database
      return res.status(201).json({ message: 'Category created' });
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}