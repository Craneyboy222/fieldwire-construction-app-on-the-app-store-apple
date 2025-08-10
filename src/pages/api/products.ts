import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!verifyToken(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  switch (req.method) {
    case 'GET':
      // Retrieve all products - This would be replaced with a database call
      return res.status(200).json([{ id: 1, name: 'Product A', price: 100 }]);
    case 'POST':
      // Create a new product
      const { name, price } = req.body;
      if (!name || !price) {
        return res.status(400).json({ error: 'Name and price are required' });
      }
      // Here, you would normally create the product in the database
      return res.status(201).json({ message: 'Product created' });
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}