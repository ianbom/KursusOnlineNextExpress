
import {categoryService} from '../services/category.service.js';

const getAllCategories = async (req, res) => {
    try {
        const categories = await categoryService.getAllCategories();
        res.status(200).json({
            status: 'success',
            data: categories
        });
    } catch (error) {
        next(error);
    }
}

const getCategoryById = async (req, res) => {
    const { categoryId } = req.params;

    try {
        const category = await categoryService.getCategoryById(categoryId);
        if (!category) {
            return res.status(404).json({
                status: 'error',
                message: 'Category not found'
            });
        }
        res.status(200).json({
            status: 'success',
            data: category
        });
    } catch (error) {
        next(error);
    }
}

const createCategory = async (req, res, next) => {

    const categoryData = req.body;
    try {
        const newCategory = await categoryService.createCategory(categoryData);
        res.status(201).json({
            status: 'success',
            data: newCategory
        });
    } catch (error) {
        res.status(404).json({
            status: 'error',
            message: error.message || 'Category not found'
        });
        next(error);    
    }
}

const updateCategory = async (req, res, next) => {
    const { categoryId } = req.params;
    const categoryData = req.body;
    try {
        const updatedCategory = await categoryService.updateCategory(categoryId, categoryData);
        res.status(200).json({
            status: 'success',
            data: updatedCategory
        });
    } catch (error) {
        res.status(404).json({
            status: 'error',
            message: error.message || 'Category not found'
        });
        next(error);
    }
}


const deleteCategory = async (req, res, next) => {
    const { categoryId } = req.params;
    try {
        await categoryService.deleteCategory(categoryId);
        res.status(204).json({
            status: 'success',
            message: 'Category deleted successfully'
        });
    } catch (error) {
        next(error);
    }
}

export const categoryController = { 
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory, 
    deleteCategory
}