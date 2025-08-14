import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/db.js';


const register = async (userData) => { 

    const { name, email, password} = userData;

    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({ 
        data:{ 
            name, 
            email, 
            password: hashedPassword
        }
    });

    delete newUser.password; // Remove password from response
    return newUser;

}

const login = async (credentials) => { 

        const {email, password} = credentials;
        const user = await prisma.user.findUnique({ 
            where: { email }
        })

        if (!user) {
            throw new Error('User not found');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);  
        if (!isPasswordValid) {
            throw new Error('Invalid password');
        }       

        const payload = { 
            id : user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '1d'
        })

        delete user.password; // Remove password from response

        return { 
            user, token
        }
}

export const authService = {
    register,
    login
}