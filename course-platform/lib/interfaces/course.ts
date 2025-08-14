import { Categories } from "./categories";
import { User } from "./user";

export interface Author {
  id: string;
  name: string;
  email: string;
  profilePictureUrl: string | null;
}

export interface CourseItem {
  id: string;
  position: number;
  title: string;
  description: string;
  youtubeUrl: string;
  courseId: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  createdAt: string;
  updatedAt: string;
  price: number;
  author: Author;
  courseItems: CourseItem[];
  categories: Category[];
}