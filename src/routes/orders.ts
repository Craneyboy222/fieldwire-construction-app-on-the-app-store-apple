import { Router, Request, Response, NextFunction } from 'express';
import { checkSchema, validationResult } from 'express-validator';
import { verifyToken, checkRole } from '../middlewares/auth';
import { createOrder, getOrder, updateOrder, deleteOrder, getAllOrders } from '../controllers/ordersController';
import { Order } from '../types/order';

const router = Router();

// Validation schema
const orderValidationSchema = checkSchema({
  customerName: {
    in: ['body'],
    isString: true,
    errorMessage: 'Customer name is required and must be a string',
  },
  items: {
    in: ['body'],
    isArray: true,
    errorMessage: 'Items must be an array',
  },
  'items.*.productId': {
    in: ['body'],
    isInt: true,
    errorMessage: 'Product ID must be an integer',
  },
  'items.*.quantity': {
    in: ['body'],
    isInt: true,
    errorMessage: 'Quantity must be an integer',
  }
});

// Error handling middleware
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
};

// Get all orders
router.get('/', verifyToken, checkRole('admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await getAllOrders();
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
});

// Get a single order
router.get('/:id', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const order = await getOrder(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (err) {
    next(err);
  }
});

// Create a new order
router.post('/', verifyToken, orderValidationSchema, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const orderData: Order = req.body;
    const newOrder = await createOrder(orderData);
    res.status(201).json(newOrder);
  } catch (err) {
    next(err);
  }
});

// Update an order
router.put('/:id', verifyToken, orderValidationSchema, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const orderId = parseInt(req.params.id, 10);
    const orderData: Order = req.body;
    const updatedOrder = await updateOrder(orderId, orderData);
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(updatedOrder);
  } catch (err) {
    next(err);
  }
});

// Delete an order
router.delete('/:id', verifyToken, checkRole('admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const result = await deleteOrder(orderId);
    if (!result) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.use(errorHandler);

export default router;
