import { Categories } from "../interfaces/categories";
import { Course } from "../interfaces/course";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

interface ApiResponse<T> {
  status: 'success';
  data: T;
}

export async function fetchCourses(): Promise<Course[]> {
  const response = await fetch(`${API_BASE_URL}/courses`); 
  if (!response.ok) {
    throw new Error('Gagal mengambil data kursus');
  }
  const result: ApiResponse<Course[]> = await response.json();
  return result.data;
}

export async function fetchCategories(): Promise<Categories[]> {
  const response = await fetch(`${API_BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error('Gagal mengambil data kategori');
  }
  const result: ApiResponse<Categories[]> = await response.json();
  return result.data;
}