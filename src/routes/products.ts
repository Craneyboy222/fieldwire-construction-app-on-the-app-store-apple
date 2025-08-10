import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateJWT, authorizeRoles } from '../middleware/auth';
import { createLogger } from '../utils/logger';
import { Product } from '../models/Product';

const router = express.Router();
const logger = createLogger('product-logger');

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/products - Retrieve all products
router.get('/', authenticateJWT, authorizeRoles('admin', 'manager'), async (req: Request, res: Response) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    logger.error('Failed to retrieve products', err);
    res.status(500).send('Server Error');
  }
});

// POST /api/products - Create a new product
router.post('/',
  authenticateJWT,
  authorizeRoles('admin'),
  body('name').isString().withMessage('Name must be a string'),
  body('description').isString().withMessage('Description must be a string'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { name, description } = req.body;
      const newProduct = await Product.create({ name, description });
      res.status(201).json(newProduct);
    } catch (err) {
      logger.error('Failed to create product', err);
      res.status(500).send('Server Error');
    }
  }
);

// GET /api/products/:id - Retrieve product details
router.get('/:id',
  authenticateJWT,
  authorizeRoles('admin', 'manager'),
  param('id').isInt().withMessage('Product ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const product = await Product.findByPk(req.params.id);
      if (!product) {
        return res.status(404).json({ msg: 'Product not found' });
      }
      res.json(product);
    } catch (err) {
      logger.error(`Failed to retrieve product with ID ${req.params.id}`, err);
      res.status(500).send('Server Error');
    }
  }
);

// PUT /api/products/:id - Update product
router.put('/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  param('id').isInt().withMessage('Product ID must be an integer'),
  body('name').optional().isString().withMessage('Name must be a string'),
  body('description').optional().isString().withMessage('Description must be a string'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { name, description } = req.body;
      const product = await Product.findByPk(req.params.id);
      if (!product) {
        return res.status(404).json({ msg: 'Product not found' });
      }
      const updatedProduct = await product.update({ name, description });
      res.json(updatedProduct);
    } catch (err) {
      logger.error(`Failed to update product with ID ${req.params.id}`, err);
      res.status(500).send('Server Error');
    }
  }
);

// DELETE /api/products/:id - Delete product
router.delete('/:id',
  authenticateJWT,
  authorizeRoles('admin'),
  param('id').isInt().withMessage('Product ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const product = await Product.findByPk(req.params.id);
      if (!product) {
        return res.status(404).json({ msg: 'Product not found' });
      }
      await product.destroy();
      res.json({ msg: 'Product deleted' });
    } catch (err) {
      logger.error(`Failed to delete product with ID ${req.params.id}`, err);
      res.status(500).send('Server Error');
    }
  }
);

export default router;