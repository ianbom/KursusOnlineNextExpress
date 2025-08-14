
import { userService } from "../services/user.service.js";

const getMe = async (req, res, next) => {

    try {
        const userId = req.user.id; 
        const userProfile = await userService.getProfileById(userId);
        res.status(200).json({
            message: 'User profile retrieved successfully',
            data: userProfile
        });
    } catch (error) {
        next(error);
    }
}

export const userController = {
    getMe
}