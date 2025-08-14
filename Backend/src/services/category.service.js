import prisma from "../config/db.js";



const getAllCategories = async () => {

    const categories = await prisma.category.findMany();
    return categories;
}

const getCategoryById = async (categoryId) => {
    const category = await prisma.category.findUnique({
        where: {
            id: categoryId
        }
    })
    return category;
}


const createCategory = async (categoryData) => {
    const {name} = categoryData;
    const newCategory = await prisma.category.create({
        data: { 
            name: name
        }
    })
    return newCategory;
}

const updateCategory = async (categoryId, categoryData) => {
    const {name} = categoryData;
    const updatedCategory = await prisma.category.update({
        where:{ 
            id: categoryId
        }, data:{ 
            name: name
        }
    })
    return updatedCategory;
}

const deleteCategory = async (categoryId) => {
    const deletedCategory = await prisma.category.delete({
        where: {
            id: categoryId
        }
    })
}


export const categoryService = { 
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
}
