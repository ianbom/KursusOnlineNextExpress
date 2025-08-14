// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

// Helper function (tidak berubah)
function getJwtSecretKey() {
  const secret = process.env.NEXT_PUBLIC_JWT_SECRET;
  if (!secret) {
    throw new Error('JWT Secret key is not set in .env.local');
  }
  return new TextEncoder().encode(secret);
}

export async function middleware(request: NextRequest) {
  console.log('--- Middleware berjalan untuk path:', request.nextUrl.pathname);

  const token = request.cookies.get('authToken')?.value;
  const { pathname } = request.nextUrl;

  // Daftar halaman otentikasi
  const authPages = ['/sign-in', '/sign-up'];

  // Jika token tidak ada
  if (!token) {
    // Jika pengguna sudah berada di halaman otentikasi, tidak perlu redirect
    if (authPages.includes(pathname)) {
      return NextResponse.next();
    }
    // Jika tidak, arahkan ke halaman sign-in
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  // Jika token ada
  try {
    // Verifikasi token untuk memastikan validitasnya
    await jwtVerify(token, getJwtSecretKey());

    // PERBAIKAN: Jika token valid dan pengguna mencoba mengakses halaman otentikasi
    if (authPages.includes(pathname)) {
      // Arahkan ke dashboard karena sudah login
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
    
  } catch (error) {
    // Jika token tidak valid (error saat verifikasi)
    console.error('JWT Verification Error:', error);
    const response = NextResponse.redirect(new URL('/sign-in', request.url));
    // Hapus cookie yang tidak valid dari browser pengguna
    response.cookies.delete('authToken');
    return response;
  }
}

// Konfigurasi Matcher (sudah benar, tetapi saya sarankan pola yang lebih skalabel)
export const config = {
  matcher: [

    '/sign-in',
    '/sign-up',

    '/dashboard',
    '/dashboard/:path*',
    '/settings/:path*',
  ],
};