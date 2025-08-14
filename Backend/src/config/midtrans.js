import Midtrans from "midtrans-client";
import 'dotenv/config';

const isProduction = process.env.MIDTRANS_IS_PRODUCTION === 'true';

const coreApi = new Midtrans.CoreApi({
    isProduction: isProduction,
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY,
});

const snap = new Midtrans.Snap({
    isProduction: isProduction,
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY,
});


export const midtransClient = { 
    snap, 
    coreApi
}