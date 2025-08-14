"use client";

import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { User } from '@/lib/interfaces/user'; // Asumsi tipe User sudah ada

// --- Fungsi API (sebaiknya di file terpisah seperti lib/api.ts) ---
async function fetchUserProfile(token: string): Promise<User> {
  const response = await fetch('http://localhost:3000/api/profile', {
    headers: { 'Authorization': `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Gagal memuat profil.');
  const result = await response.json();
  return result.data;
}

// --- Custom Hook ---
export function useSettings() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // State untuk form update profil
  const [profileData, setProfileData] = useState({ name: '' });
  const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // State untuk form update password
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // Efek untuk memuat data pengguna awal
  useEffect(() => {
    const loadData = async () => {
      const token = Cookies.get('authToken');
      if (!token) {
        setError("Anda harus login untuk mengakses halaman ini.");
        setIsLoading(false);
        return;
      }
      try {
        const userData = await fetchUserProfile(token);
        setUser(userData);
        setProfileData({ name: userData.name }); // Inisialisasi form profil
      } catch (err) {
        setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Fungsi untuk menangani update profil
  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingProfile(true);
    setError(null);

    try {
      const token = Cookies.get('authToken');
      if (!token) throw new Error("Tidak terautentikasi.");
      
      const formData = new FormData();
      formData.append('name', profileData.name);
      if (profilePictureFile) {
        formData.append('profilePicture', profilePictureFile);
      }
      // Password tidak diupdate dari form ini

      const response = await fetch('http://localhost:3000/api/profile', { // Sesuaikan endpoint jika berbeda
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData, // Gunakan FormData karena ada file
      });
      
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Gagal memperbarui profil.");

      setUser(result.data); // Perbarui data user di state
      alert("Profil berhasil diperbarui!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  // Fungsi untuk menangani update password
  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("Password baru tidak cocok.");
      return;
    }
    setIsUpdatingPassword(true);
    setError(null);
    
    // TODO: Implement API call untuk update password
    // Anda perlu membuat endpoint baru di backend, misal PUT /api/profile/change-password
    console.log("Mengupdate password dengan data:", passwordData);
    alert("Fungsi update password belum diimplementasikan di backend.");
    setIsUpdatingPassword(false);
  };
  
  return {
    user,
    isLoading,
    error,
    profileData,
    setProfileData,
    setProfilePictureFile,
    handleProfileUpdate,
    isUpdatingProfile,
    passwordData,
    setPasswordData,
    handlePasswordUpdate,
    isUpdatingPassword,
  };
}