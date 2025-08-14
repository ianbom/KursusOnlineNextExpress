import { useState, useEffect, useMemo } from 'react';
import { Course } from '@/lib/interfaces/course';
import { Categories } from '@/lib/interfaces/categories';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export function useCourses() {
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Categories[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const token = Cookies.get('authToken');
        
        // Fetch courses
        const coursesResponse = await fetch(`${API_URL}/api/course`);
        
        // Fetch my courses (only if user is authenticated)
        let myCoursesData = [];
        if (token) {
          try {
            const myCoursesResponse = await fetch(`${API_URL}/api/profile/my-course`, { 
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
            });
            if (myCoursesResponse.ok) {
              const myCoursesResult = await myCoursesResponse.json();
              myCoursesData = Array.isArray(myCoursesResult) 
                ? myCoursesResult 
                : myCoursesResult?.status === 'success' 
                  ? myCoursesResult.data 
                  : [];
            }
          } catch (err) {
            console.warn('Failed to fetch my courses:', err);
          }
        }
        
        if (!coursesResponse.ok) throw new Error('Failed to fetch courses');
        const coursesData = await coursesResponse.json();
        
        // Handle different response formats
        const courses = Array.isArray(coursesData) 
          ? coursesData 
          : coursesData?.status === 'success' 
            ? coursesData.data 
            : [];

        // Fetch categories
        const categoriesResponse = await fetch(`${API_URL}/api/category`);
        const categoriesData = categoriesResponse.ok 
          ? await categoriesResponse.json() 
          : [];
        
        const categories = Array.isArray(categoriesData)
        ? categoriesData
        : categoriesData?.status === 'success'
            ? categoriesData.data
            : [];

        setAllCourses(Array.isArray(courses) ? courses : []);
        setMyCourses(Array.isArray(myCoursesData) ? myCoursesData : []);
        setCategories(Array.isArray(categories) ? categories : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
        console.error('Fetch error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Create a set of purchased course IDs for quick lookup
  const purchasedCourseIds = useMemo(() => {
    return new Set(myCourses.map(course => course.id));
  }, [myCourses]);

  // Filter courses
  const filteredCourses = useMemo(() => {
    return allCourses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "all" || 
                            (course.categories?.some(cat => cat.name === selectedCategory));
      
      const priceInThousands = course.price / 1000;
      let matchesPrice = true;
      if (priceRange === "free") matchesPrice = course.price === 0;
      else if (priceRange === "under100") matchesPrice = priceInThousands < 100;
      else if (priceRange === "100to500") matchesPrice = priceInThousands >= 100 && priceInThousands <= 500;
      else if (priceRange === "over500") matchesPrice = priceInThousands > 500;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [allCourses, searchQuery, selectedCategory, priceRange]);

  // Helper function to check if a course is purchased
  const isCoursesPurchased = (courseId: string) => {
    return purchasedCourseIds.has(courseId);
  };

  return {
    courses: allCourses,
    myCourses,
    categories: categories,
    filteredCourses,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    isCoursesPurchased
  };
}