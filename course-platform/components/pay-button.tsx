// components/pay-button.tsx
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

declare global {
  interface Window {
    snap: any;
  }
}

interface PaymentButtonProps {
  courseId: string;
}

export default function PaymentButton({ courseId }: PaymentButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // FUNGSI BARU UNTUK MENSIMULASIKAN WEBHOOK DARI FRONTEND
  const updateTransactionStatus = async (orderId: string, paymentType: string) => {

    console.log('INI PARAMSS', orderId, paymentType);

    try {
      const token = Cookies.get('authToken');
      // Panggil endpoint backend khusus untuk update status
      const response = await fetch('http://localhost:3000/api/transaction/order/callback', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Endpoint ini kita proteksi
        },
        body: JSON.stringify({
          midtransId: orderId,
          paymentType: paymentType,
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Gagal mengupdate status transaksi.');
      }
      console.log("Status transaksi berhasil diupdate oleh frontend:", result.data);
    } catch (error) {
      console.log('WEBHOOK ERORRR', error);
      console.error("Gagal saat memanggil fake webhook:", error);
      alert("Pembayaran Anda berhasil, namun terjadi sedikit penundaan dalam pembaruan status. Silakan cek dashboard Anda sesaat lagi.");
    }
  };


  const handlePayment = async () => {
    setIsLoading(true);
    setError(null);

    const token = Cookies.get('authToken');
    if (!token) {
      router.push(`/sign-in?redirect=/checkout/${courseId}`);
      return;
    }

    try {
      // Panggil API untuk membuat transaksi dan mendapatkan snapToken
      const response = await fetch(`http://localhost:3000/api/transaction/order/${courseId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Gagal memulai transaksi.');
      
      const { snapToken } = result.data;
      if (!snapToken) throw new Error('Snap Token tidak diterima.');

      // Buka popup pembayaran
      window.snap.pay(snapToken, {
        onSuccess: async (midtransResult: any) => {
          console.log('Pembayaran Berhasil di Frontend:', midtransResult);
          
          // PANGGIL FUNGSI "FAKE WEBHOOK" KITA
          await updateTransactionStatus(midtransResult.order_id, midtransResult.payment_type);

          alert("Pembayaran berhasil! Anda akan diarahkan ke dashboard.");
          router.push('/dashboard');
        },
        onPending: (result: any) => {
          console.log('Pembayaran Tertunda:', result);
          alert("Menunggu pembayaran Anda.");
          router.push('/dashboard');
        },
        onError: (result: any) => {
          console.error('Error Pembayaran:', result);
          setError('Terjadi kesalahan saat proses pembayaran.');
          setIsLoading(false);
        },
        onClose: () => {
          console.log('Popup pembayaran ditutup.');
          setIsLoading(false);
        }
      });
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <>
      {error && <p className="text-sm text-red-400 text-center mb-4">{error}</p>}
      <Button 
        size="lg" 
        className="w-full" 
        onClick={handlePayment}
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Memproses...
          </>
        ) : 'Lanjutkan ke Pembayaran'}
      </Button>
    </>
  );
}