"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from 'js-cookie';
import { Course, CourseItem } from "@/lib/interfaces/course"; // Asumsi Anda punya file index.ts untuk tipe

// --- Fungsi API (sebaiknya di file terpisah seperti lib/api.ts) ---
async function fetchCourseForLearning(courseId: string, token: string): Promise<Course> {
  // Pastikan URL dan port sudah benar
  const response = await fetch(`http://localhost:3000/api/courses/${courseId}/learn-course`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('Akses ditolak. Anda mungkin belum terdaftar di kursus ini atau sesi Anda telah berakhir.');
    }
    throw new Error('Gagal memuat konten kursus.');
  }

  const result = await response.json();
  return result.data;
}

// --- Custom Hook ---
export function useCoursePlayer(courseId: string) {
  const router = useRouter();
  
  // State untuk data, loading, dan error
  const [course, setCourse] = useState<Course | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State untuk mengelola materi pelajaran
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  useEffect(() => {
    const loadCourse = async () => {
      const token = Cookies.get('authToken');
      if (!token) {
        // Jika tidak login, arahkan ke halaman sign-in
        router.push(`/sign-in?redirect=/courses/${courseId}/learn`);
        return;
      }

      try {
        setIsLoading(true);
        const courseData = await fetchCourseForLearning(courseId, token);
        
        // Urutkan courseItems berdasarkan posisi sekali saja saat data diterima
        courseData.courseItems.sort((a, b) => a.position - b.position);
        
        setCourse(courseData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Terjadi kesalahan yang tidak diketahui");
      } finally {
        setIsLoading(false);
      }
    };

    if (courseId) {
      loadCourse();
    }
  }, [courseId, router]);

  // Data turunan (derived data)
  const currentLesson = course?.courseItems[currentLessonIndex] || null;
  const progress = course ? ((currentLessonIndex + 1) / course.courseItems.length) * 100 : 0;
  
  // Fungsi navigasi
  const goToNextLesson = () => {
    if (course && currentLessonIndex < course.courseItems.length - 1) {
      setCurrentLessonIndex(prev => prev + 1);
    }
  };

  const goToPreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(prev => prev - 1);
    }
  };

  // Kembalikan semua yang dibutuhkan oleh UI
  return {
    course,
    isLoading,
    error,
    currentLesson,
    currentLessonIndex,
    progress,
    setCurrentLessonIndex,
    goToNextLesson,
    goToPreviousLesson,
  };
}