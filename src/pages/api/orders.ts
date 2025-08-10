import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!verifyToken(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  switch (req.method) {
    case 'GET':
      // Retrieve all orders - This would be replaced with a database call
      return res.status(200).json([{ id: 1, product: 'Product A', quantity: 2 }]);
    case 'POST':
      // Create a new order
      const { productId, quantity } = req.body;
      if (!productId || !quantity) {
        return res.status(400).json({ error: 'Product ID and quantity are required' });
      }
      // Here, you would normally create the order in the database
      return res.status(201).json({ message: 'Order created' });
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}