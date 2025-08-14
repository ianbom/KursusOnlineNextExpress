import { profileService } from "../services/profile.service.js";
import cloudinary from '../config/cloudinary.js';
import fs from 'fs/promises';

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

const myProfile = async (req, res) => { 
    const userId = req.user.id
    try {
        const profile = await profileService.myProfile(userId); 
        res.status(201).send({ 
            status: 'success',
            data: profile
        })
    } catch (error) {
        next(error)
    }
}

const myCourse = async (req, res, next) => { 
    const userId = req.user.id
    try {
        const course = await profileService.myCourse(userId); 
        res.status(201).send({ 
            status: 'success',
            data: course
        })
    } catch (error) {
        next(error)
    }
}

const learnCourse = async (req, res, next) => { 
    const userId = req.user.id
    const {courseId} = req.params
    console.log(userId, courseId)
    try {
        const course = await profileService.learnCourse(courseId, userId); 
        res.status(201).send({ 
            status: 'success',
            data: course
        })
    } catch (error) {
        next(error)
    }
}

const getVideoUrl = async (req, res, next) => {
    try {
        const { courseId, itemId } = req.params;
        const userId = req.user.id;

        // Panggil service untuk memverifikasi akses dan mendapatkan URL
        const videoUrl = await profileService.getVideoUrl(userId, courseId, itemId);

        res.status(200).json({
            status: 'success',
            data: {
                youtubeUrl: videoUrl,
            }
        });
    } catch (error) {
        next(error);
    }
};

const updateProfile = async (req, res, next) => { 

    const userId = req.user.id 
    const profilePictureUrl = await handleUpload(req.file ? req.file.path : null);

    try {
        const user = await profileService.updateProfile(userId, req.body, profilePictureUrl);
        res.status(201).send({ 
            status: 'success', 
            data:user
        });
    } catch (error) {
        next(error)
    }

}


export const profileController = { 
    myProfile, 
    myCourse, 
    learnCourse, 
    getVideoUrl, 
    updateProfile
}