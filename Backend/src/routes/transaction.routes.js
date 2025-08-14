import { Router } from 'express';
const router = Router();
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { transactionController } from '../controllers/transaction.controller.js'; 

router.post(
  '/order/:courseId',
  authenticateToken,
  transactionController.createOrder
);

router.put(
  '/order/callback',
  transactionController.callbackPayment
);

export default router;