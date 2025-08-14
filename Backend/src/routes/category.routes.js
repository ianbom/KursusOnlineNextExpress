import { Router } from 'express';
import {categoryController} from '../controllers/category.controller.js';
import { authorizeRole, authenticateToken } from '../middlewares/auth.middleware.js';

const router = Router();


router.get('/', categoryController.getAllCategories, );
router.get('/category/:categoryId', categoryController.getCategoryById);
router.post(
  '/',
  authenticateToken,
  authorizeRole(['ADMIN']),
  categoryController.createCategory
);
router.put('/:categoryId', categoryController.updateCategory);
router.delete('/:categoryId', categoryController.deleteCategory);

export default router;