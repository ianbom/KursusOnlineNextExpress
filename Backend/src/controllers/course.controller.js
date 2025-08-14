import fs from 'fs/promises';
import { courseService } from '../services/course.service.js';
import cloudinary from '../config/cloudinary.js';

const handleUpload = async (filePath) => {
    if (!filePath) return null;

    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder: "course-thumbnails",
            resource_type: "image"
        });
        await fs.unlink(filePath); 
        return result.secure_url;
    } catch (error) {
        try {
            await fs.unlink(filePath);
        } catch (cleanupError) {
            console.error("Gagal membersihkan file sementara:", cleanupError);
        }
        throw new Error(`Gagal mengunggah gambar: ${error.message}`);
    }
};

const createCourse = async (req, res, next) => {
    try {
        const finalThumbnailUrl = await handleUpload(req.file ? req.file.path : null);
        const newCourse = await courseService.createCourse(req.body, finalThumbnailUrl);
        res.status(201).json({
            status: 'success',
            message: 'Kursus berhasil dibuat',
            data: newCourse,
        });
    } catch (error) {
        next(error); 
    }
};

const updateCourse = async (req, res, next) => {
    try {
        const { courseId } = req.params;

        const finalThumbnailUrl = await handleUpload(req.file ? req.file.path : null);
        const courseData = { ...req.body };
        const dataToUpdate = finalThumbnailUrl ? { ...courseData, thumbnailUrl: finalThumbnailUrl } : courseData;
        const updatedCourse = await courseService.updateCourse(courseId, dataToUpdate, finalThumbnailUrl);
        
        res.status(200).json({
            status: 'success',
            message: 'Kursus berhasil diperbarui',
            data: updatedCourse,
        });
    } catch (error) {
        next(error); 
    }
};

const getAllCourses = async (req, res, next) => {
    try {
        const courses = await courseService.getAllCourses();
        res.status(200).json({
            status: 'success',
            data: courses
        });
    } catch (error) {
        next(error); // Serahkan ke error handler pusat
    }
};

const getCourseById = async (req, res, next) => { 

    const { courseId } = req.params;

    try {
        const course = await courseService.getCourseById(courseId);
        res.status(200).json({
            status: 'success',
            data: course
        })

    } catch (error) {
        next(error)
    }
}

export const courseController = {
    createCourse,
    updateCourse,
    getAllCourses,
    getCourseById
};