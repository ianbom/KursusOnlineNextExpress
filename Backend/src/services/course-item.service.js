
import prisma from "../config/db.js";


const createCourseItem = async (courseItemData) => {

    const {position, title, description, youtubeUrl, durationInSeconds, courseId} = courseItemData; 

    const newCourseItem = await prisma.courseItem.create({ 
        data: { 
            position, title, description, youtubeUrl, durationInSeconds, courseId, 
        }, 
        include : { 
            course:{ 
                select:{ 
                    id:true, 
                    title:true, 
                    author:{ 
                        select:{
                            id: true, 
                            name:true
                        }
                    }, 
                    categories: {
                        select:{
                            id:true, 
                            name:true
                        }
                    }
                },   
            }
        }
    });
    return newCourseItem;
}

const updateCourseItem = async (courseItemId, courseItemData) => { 

    const {position, title, description, youtubeUrl, durationInSeconds, courseId} = courseItemData; 

    const updatedCourseItem = await prisma.courseItem.update({ 
        where: {id: courseItemId}, 
         data: {position, title, description, youtubeUrl, durationInSeconds, courseId}, 
         include : { 
            course:{ 
                select:{ 
                    id:true, 
                    title:true, 
                    author:{ 
                        select:{
                            id: true, 
                            name:true
                        }
                    }, 
                    categories: {
                        select:{
                            id:true, 
                            name:true
                        }
                    }
                },   
            }
        }
    })

    return updatedCourseItem;

}


export const courseItemService = {
    createCourseItem,
    updateCourseItem
}