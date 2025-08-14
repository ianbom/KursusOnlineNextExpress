
import prisma from '../config/db.js'
import { midtransClient } from "../config/midtrans.js";
import cuid from "cuid";

const orderCourse = async (courseId, userId) => {
    
    const existingTransaction = await findPendingTransaction(courseId, userId);

    if (existingTransaction) {
        console.log("Transaksi PENDING sudah ada, menggunakan token yang lama.");
        return existingTransaction;
    } else{ 
        console.log("Tidak ada transaksi PENDING, membuat yang baru.");
            const course = await prisma.course.findUnique({
        where: { id: courseId },
        select: { id: true, title: true, price: true }
    });

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true }
    });

    if (!course || !user) {
        throw new Error("Kursus atau pengguna tidak ditemukan.");
    }

    const transactionId = cuid();

    const parameter = {
        transaction_details: {
            order_id: transactionId,
            gross_amount: course.price,
        },
        item_details: [{
            id: course.id,
            price: course.price,
            quantity: 1,
            name: course.title,
        }],
        customer_details: {
            first_name: user.name,
            email: user.email,
        },
    };

    const snapToken = await midtransClient.snap.createTransactionToken(parameter);

    const newTransaction = await prisma.transaction.create({
        data: {
            id: transactionId, 
            midtransId: transactionId, 
            amount: course.price,
            status: 'PENDING', 
            snapToken: snapToken, 
            userId: userId,
            courseId: courseId,
        },include:{ 
            user:{ 
                select: { 
                    name: true, 
                    id: true
                }
            }, 
            course: {
                select:{ 
                    title:true, 
                    id:true
                }
            }
        }
    });

   

    return newTransaction;
    }

    
};


const findPendingTransaction = async (courseId, userId) => {
    
    const transaction = await prisma.transaction.findFirst({
        where: {
            courseId: courseId,
            userId: userId,
            status: 'PENDING' 
        },include:{ 
            user:{ 
                select: { 
                    name: true, 
                    id: true
                }
            }, 
            course: {
                select:{ 
                    title:true, 
                    id:true
                }
            }
        }
    });
    return transaction;
};


const callbackSuccessPayment = async (midtransId, paymentType) => { 

    

    const transaction = await prisma.transaction.update({ 
        where:{ 
            midtransId: midtransId
        }, 
        data:{ 
            paymentType: paymentType, 
            status: 'SUCCESS'            
        }
    })

    enrollUserToCourse(transaction.userId, transaction.courseId);

    return transaction;
}


const enrollUserToCourse =  async (userId, courseId)  =>{ 

    const existingEnrollment = await checkUserEnrollmentCourse(userId, courseId); 

    if (existingEnrollment) {
        console.log('Anda sudah ikut course')
        return existingEnrollment;
    }

    const enrollment = prisma.enrollment.create({ 
        data:{ 
            userId: userId, 
            courseId: courseId, 
        },
        include:{ 
            user:{ 
                select:{ 
                    name:true,
                    id:true
                }
            }, 
            course:{ 
                select:{ 
                    title:true, 
                    id:true
                }
            }
        }
    })

    return enrollment;

}

const checkUserEnrollmentCourse = async (userId, courseId) => { 
    const existingEnrollment = await prisma.enrollment.findFirst({
        where: { 
            userId: userId, 
            courseId: courseId
        },
        include:{ 
            user:{ 
                select:{ 
                    name:true,
                    id:true
                }
            }, 
            course:{ 
                select:{ 
                    title:true, 
                    id:true
                }
            }
        }
    })
    return existingEnrollment;
}

export const transactionService = { 
    orderCourse, 
    callbackSuccessPayment
}