import { Router } from 'express';
import { courseController } from '../controllers/course.controller.js';
import { authorizeRole, authenticateToken } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/upload.middleware.js'; 

const router = Router();


router.get('/', courseController.getAllCourses );
router.post(
  '/',
  authenticateToken,
  authorizeRole(['ADMIN']),
  upload.single('thumbnail'),
  courseController.createCourse
);
router.put(
  '/:courseId',
  authenticateToken,
  authorizeRole(['ADMIN']),
  upload.single('thumbnail'),
  courseController.updateCourse
);
router.get(
  '/:courseId',

  courseController.getCourseById
);


export default router;