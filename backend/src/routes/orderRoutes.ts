import express from 'express';
import { createOrder, getOrders, updateOrderStatus } from '../controllers/orderController';
import { auth, authorize } from '../middleware/auth';

const router = express.Router();

router.post('/', auth, createOrder);
router.get('/', auth, getOrders);
router.patch('/:id', auth, authorize('admin', 'driver'), updateOrderStatus);

export default router;
