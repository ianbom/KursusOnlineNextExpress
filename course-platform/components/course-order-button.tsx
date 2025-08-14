// components/course-order-button.tsx
"use client"; // TANDAI SEBAGAI CLIENT COMPONENT

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

// Deklarasikan window.snap agar TypeScript tidak error
declare global {
  interface Window {
    snap: any;
  }
}

interface CourseOrderButtonProps {
  courseId: string;
  price: number;
}

export function CourseOrderButton({ courseId, price }: CourseOrderButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOrder = async () => {
    setIsLoading(true);
    setError(null);

    const token = Cookies.get('authToken');
    if (!token) {
      router.push(`/sign-in?redirect=/courses/${courseId}`);
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/api/transaction/order/${courseId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Gagal membuat pesanan.');
      }
     
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      router.replace(`/checkout/${courseId}`)
    }
  };

  return (
    <>
      {error && (
        <p className="text-sm text-red-400 text-center mb-4">{error}</p>
      )}
      <Button 
        size="lg" 
        className="w-full" 
        onClick={handleOrder}
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : price === 0 ? "Akses Gratis" : "Beli Sekarang"}
      </Button>
    </>
  );
}