import { courseItemService } from "../services/course-item.service.js";


const createCourseItem = async (req, res, next) => {

    const courseItemData = req.body;

    try {
        
        const newCourseItem = await courseItemService.createCourseItem(courseItemData)
        res.status(200).json({
            status: 'success',
            data: newCourseItem
        });
    } catch (error) {
        res.status(500)
        res.json({
            status: 'error', 
            message: error.message
        });
        next(error);
    }

}

const updateCourseItem = async (req, res, next) => {

    const courseItemData = req.body;
    const {courseItemId} = req.params
    try {
        
        const newCourseItem = await courseItemService.updateCourseItem(courseItemId, courseItemData)
        res.status(200).json({
            status: 'success',
            data: newCourseItem
        });
    } catch (error) {
        res.status(500)
        res.json({
            status: 'error', 
            message: error.message
        });
        next(error);
    }

}

export const courseItemController = {
    createCourseItem,
    updateCourseItem
}

