import prisma from '../config/db.js';

const getProfileById = async (userId) => { 

    const user = await prisma.user.findUnique({
        where: { id: userId },
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
              profilePictureUrl: true,
              createdAt: true,
              updatedAt: true,
            },
    })

    if (!user) {
        throw new Error('User not found');
    }

    return user;

}

export const userService = {
  getProfileById,
};