import prisma from "../config/db.js";
import bcrypt from "bcryptjs";

const myProfile = async (userId) => { 
    const profile = await prisma.user.findUnique({ 
        where:{ 
            id: userId
        }

    })
    return profile;
}

const myCourse = async (userId) => { 
    const enrollments = await prisma.enrollment.findMany({ 
        where: { 
            userId: userId
        }, include:{ 
            course: { 
                include:{ 
                    categories: true,
                    author:true
                }, 
                
            }
            
        }
    })
    const courses = enrollments.map(enrollment => enrollment.course);
    return courses
}


const learnCourse = async (courseId, userId) => { 

    const enrollment = await prisma.enrollment.findFirst({ 
        where:{ 
            userId:userId, 
            courseId: courseId
        }
    })

    if (!enrollment) {
        throw new Error('Anda belum mendaftar kursus ini')
    }
    const course = await prisma.course.findUnique({ 
        where:{ 
            id: courseId
        }, include:{ 
            categories: true, 
            courseItems:true, 
            author:true
        }
    })
    console.log(course)
    return course

}

const getVideoUrl = async (userId, courseId, itemId) => {
    // 1. Verifikasi bahwa pengguna terdaftar di kursus ini
    const enrollment = await prisma.enrollment.findUnique({
        where: {
            userId_courseId: { userId, courseId }
        }
    });

    if (!enrollment) {
        throw new Error("Akses ditolak. Anda tidak terdaftar di kursus ini.");
    }

    // 2. Ambil item kursus dan pastikan itu milik kursus yang benar
    const courseItem = await prisma.courseItem.findFirst({
        where: {
            id: itemId,
            courseId: courseId
        },
        select: {
            youtubeUrl: true
        }
    });

    if (!courseItem) {
        throw new Error("Materi kursus tidak ditemukan.");
    }

    // 3. Kembalikan URL YouTube
    return courseItem.youtubeUrl;
};


const updateProfile = async (userId, profileData, profilePictureUrl) => { 
    const { name, password } = profileData;

    // PERBAIKAN 3: Buat object data yang dinamis
    const updateData = {};
    
    if (name) {
        updateData.name = name;
    }
    
    // PERBAIKAN 4: Hash password hanya jika ada password baru
    if (password) {
        updateData.password = await bcrypt.hash(password, 10);
    }
    
    // PERBAIKAN 5: Update profile picture hanya jika ada
    if (profilePictureUrl) {
        updateData.profilePictureUrl = profilePictureUrl;
    }

    // PERBAIKAN 6: Validasi apakah ada data yang akan diupdate
    if (Object.keys(updateData).length === 0) {
        throw new Error('Tidak ada data yang akan diperbarui');
    }

    // PERBAIKAN 7: Return user data dan exclude password
    const user = await prisma.user.update({
        where: { 
            id: userId
        }, 
        data: updateData,
        select: {
            id: true,
            name: true,
            email: true,
            profilePictureUrl: true,
            createdAt: true,
            updatedAt: true
            // password: false (tidak perlu direturn)
        }
    });

    return user;
};

export const profileService = { 
    myProfile, 
    myCourse, 
    learnCourse,
    getVideoUrl, 
    updateProfile
}