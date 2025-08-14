
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User as UserIcon, Settings, LogOut, BookOpen } from 'lucide-react';
import Cookies from 'js-cookie';

import { User } from "@/lib/interfaces/user";

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();

  // State untuk menyimpan data pengguna yang sudah login
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Tambahkan state loading

  useEffect(() => {
    const loadUser = async () => {
      const token = Cookies.get('authToken');
      if (token) {
        try {
          // Panggil API untuk mendapatkan data user
          const response = await fetch('http://localhost:3000/api/profile', { 
            headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`, // Endpoint ini kita proteksi
            },
          });
          const userData = await response.json();
          
          setUser(userData.data);
        } catch (error) {
          console.error("Gagal memuat profil:", error);
          // Jika token tidak valid, hapus cookie dan logout
          Cookies.remove('authToken');
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    };

    loadUser();
  }, [pathname]); // Jalankan ulang saat path berubah

  const handleLogout = () => {
    Cookies.remove('authToken');
    setUser(null);
    router.push('/sign-in');
  };

  // Helper untuk inisial nama
  const getInitials = (name: string = "") => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  // Tampilkan UI loading skeleton sederhana untuk menghindari "flicker"
  if (isLoading) {
    return <div className="h-16 border-b border-zinc-800 bg-zinc-950"></div>;
  }
  
  return (
    <nav className="border-b border-zinc-800 bg-zinc-950/95 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-white">LearnHub</Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/courses" className={`text-sm font-medium transition-colors hover:text-white ${pathname.startsWith('/courses') ? 'text-white' : 'text-zinc-400'}`}>
                Courses
              </Link>
              {user && (
                <>
                <Link href="/dashboard" className={`text-sm font-medium transition-colors hover:text-white ${pathname === '/dashboard' ? 'text-white' : 'text-zinc-400'}`}>
                  Dashboard
                </Link>
                <Link href="/myCourse" className={`text-sm font-medium transition-colors hover:text-white ${pathname === '/myCourse' ? 'text-white' : 'text-zinc-400'}`}>
                  My Course
                </Link>
                </>
             
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              // Tampilan jika user sudah login
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={user.profilePictureUrl || ""} alt={user.name} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-zinc-900 border-zinc-800" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none text-white">{user.name}</p>
                      <p className="text-xs leading-none text-zinc-400">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-zinc-800" />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center cursor-pointer">
                      <BookOpen className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings" className="flex items-center cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-zinc-800" />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-400 focus:text-red-400 focus:bg-red-900/50 cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              // Tampilan jika belum login
              <div className="flex items-center space-x-2">
                <Button variant="ghost" asChild><Link href="/sign-in">Sign In</Link></Button>
                <Button asChild><Link href="/sign-up">Sign Up</Link></Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}