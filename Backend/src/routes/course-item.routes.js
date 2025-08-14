import { Router } from 'express';
import { courseItemController } from '../controllers/course-item.controller.js';
import { authorizeRole, authenticateToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.post(
  '/',
  authenticateToken,
  authorizeRole(['ADMIN']),
  courseItemController.createCourseItem
);

router.put(
  '/:courseItemId',
  authenticateToken,
  authorizeRole(['ADMIN']),
  courseItemController.updateCourseItem
);

export default router;