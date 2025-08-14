import {authService} from '../services/auth.service.js'


const register = async (req, res) => {
    try {   
        const newUser = await authService.register(req.body);
        res.status(201).json({
            message: 'User registered successfully',
            data: newUser
        });
    } catch (error) {
        next(error);
    }
}

const login = async (req, res, next) => {
    try {
        const result = await authService.login(req.body);
        res.status(200).json({
            message: 'Login successful',
            data: result
        });
    } catch (error) {
        next(error);
    }   

}

export const authController = {
    register,
    login
}