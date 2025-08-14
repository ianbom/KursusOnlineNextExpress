import { Router } from 'express';
import upload from '../middlewares/upload.middleware.js'; 
import { profileController } from '../controllers/profile.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';
const router = Router();

router.get('/',  authenticateToken, profileController.myProfile);
router.get('/my-course',  authenticateToken, profileController.myCourse);
router.get('/:courseId/learn-course',  authenticateToken, profileController.learnCourse);
router.get('/:courseId/items/:itemId/video-url', authenticateToken, profileController.getVideoUrl);
router.put('/',  authenticateToken, upload.single('profilePicture'), profileController.updateProfile);

export default router;