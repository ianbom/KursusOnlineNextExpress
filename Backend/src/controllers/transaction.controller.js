import { transactionService } from "../services/transaction.service.js";

const createOrder = async (req, res, next) => {
    try {
        const { courseId } = req.params;
        const userId = req.user.id;
        const transaction = await transactionService.orderCourse(courseId, userId);

        res.status(201).json({
            status: 'success',
            message: 'Order berhasil dibuat, silakan lanjutkan pembayaran.',
            data: transaction,
        });
    } catch (error) {
        next(error);
    }
};


const callbackPayment = async(req, res, next) => { 
    const {paymentType, midtransId} = req.body
    try {
        const transaction = await transactionService.callbackSuccessPayment(midtransId,paymentType)
        res.status(201).json({
            status: 'success',
            message: 'Pembayaran berhasil',
            data: transaction,
        });
    } catch (error) {
         next(error);
    }

}

export const transactionController = { 
    createOrder, 
    callbackPayment
}