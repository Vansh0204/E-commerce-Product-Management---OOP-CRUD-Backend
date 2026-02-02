import { Router } from 'express';
import productRoutes from './ProductRoutes';
import authRoutes from './AuthRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);

export default router;
