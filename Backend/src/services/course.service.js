
import prisma from "../config/db.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs/promises";


const getAllCourses = async () => { 
    const courses = await prisma.course.findMany({
        select:{ 
            id: true,
            title: true,
            description: true,
            createdAt: true,
            updatedAt: true,
            thumbnailUrl: true,
            price: true,
            author: { 
                select:{ 
                    id: true,
                    name: true,
                    email: true,
                    profilePictureUrl: true
                }
            }, 
            categories: { 
                select: { 
                    id: true,
                    name: true
                }
            }
        }
    }); 

    return courses;
}

const getCourseById = async (courseId) => {

    const course = await prisma.course.findUnique({
        where: { id: courseId },
        select:{ 
            id: true,
            title: true,
            description: true,
            thumbnailUrl: true,
            createdAt: true,
            updatedAt: true,
            price: true,
            author: { 
                select:{ 
                    id: true,
                    name: true,
                    email: true,
                    profilePictureUrl: true
                }
            }, 
            courseItems:{ 
                select:{ 
                    id: true,
                    position: true,
                    title: true,
                    description: true,
                    youtubeUrl: true,
                    courseId: true
                }
            }, 
            categories: { 
                select: { 
                    id: true,
                    name: true
                }
            }
        }
    })

    return course;
}


const createCourse = async (courseData, finalThumbnailUrl) => {
    const { title, description, price, categoryIds, authorId } = courseData;

    if (!title || !price || !authorId) {
        throw new Error('Judul, harga, dan ID penulis wajib diisi.');
    }
    
    if (categoryIds && categoryIds.length > 0) {
        const existingCategories = await prisma.category.findMany({
            where: { id: { in: categoryIds } },
        });

        if (existingCategories.length !== categoryIds.length) {
            throw new Error('Satu atau lebih kategori tidak ditemukan.');
        }
    }

    return prisma.course.create({
        data: {
            title,
            description,
            thumbnailUrl: finalThumbnailUrl, // URL yang sudah jadi dari controller
            price: parseInt(price, 10), 
            authorId, 
            categories: {
                connect: categoryIds ? categoryIds.map(id => ({ id })) : undefined,
            },
        },
        include: {
            categories: true, 
            author: { select: { name: true, email: true } }
        },
    });
};


const updateCourse = async (courseId, courseData, finalThumbnailUrl) => {
    const { title, description, price, categoryIds, authorId } = courseData;

    const courseToUpdate = await prisma.course.findUnique({ where: { id: courseId } });
    if (!courseToUpdate) {
        throw new Error(`Kursus dengan ID ${courseId} tidak ditemukan.`);
    }

    return prisma.course.update({
        where: { id: courseId },
        data: {
            title,
            description,
            price: price ? parseInt(price, 10) : undefined,
            authorId,
            thumbnailUrl: finalThumbnailUrl, // URL baru jika ada, jika tidak, field ini tidak akan dikirim
            categories: categoryIds ? { set: categoryIds.map(id => ({ id })) } : undefined,
        },
        include: {
            categories: true,
            author: { select: { id: true, name: true, email: true } },
        },
    });
};


const createCourseItem = async (courseItemData) => {
    const {position, title, description, youtubeUrl, courseId} = courseItemData;

    const courseItem = await prisma.courseItem.create({
        data:{ 
            position,
            title,
            description,
            youtubeUrl,
            courseId
        }
    })

    return courseItem;
}



export const courseService = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    createCourseItem
}