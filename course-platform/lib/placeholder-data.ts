export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  enrolledCourses: string[]
  createdAt: Date
}

export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  instructorAvatar?: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  duration: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  category: string
  thumbnail: string
  lessons: Lesson[]
  tags: string[]
  enrolled: number
  createdAt: Date
}

export interface Lesson {
  id: string
  title: string
  duration: string
  videoUrl: string
  description?: string
  attachments?: Attachment[]
  completed?: boolean
}

export interface Attachment {
  id: string
  name: string
  type: 'pdf' | 'zip' | 'doc'
  url: string
  size: string
}

export interface Category {
  id: string
  name: string
  icon: string
  courseCount: number
}

export const mockUser: User = {
  id: "1",
  name: "John Doe",
  email: "john@example.com",
  avatar: "/diverse-user-avatars.png",
  enrolledCourses: ["1", "2"],
  createdAt: new Date("2024-01-01")
}

export const mockCourses: Course[] = [
  {
    id: "1",
    title: "Complete React Development Course",
    description: "Master React from basics to advanced concepts including hooks, context, and modern patterns.",
    instructor: "Sarah Johnson",
    instructorAvatar: "/instructor-sarah.png",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviewCount: 1234,
    duration: "12 hours",
    level: "Intermediate",
    category: "Web Development",
    thumbnail: "/react-course-thumbnail.png",
    enrolled: 5432,
    tags: ["React", "JavaScript", "Frontend"],
    createdAt: new Date("2024-01-15"),
    lessons: [
      {
        id: "1-1",
        title: "Introduction to React",
        duration: "15:30",
        videoUrl: "/placeholder-video.mp4",
        description: "Learn the basics of React and why it's popular"
      },
      {
        id: "1-2",
        title: "Components and JSX",
        duration: "22:45",
        videoUrl: "/placeholder-video.mp4",
        description: "Understanding React components and JSX syntax"
      }
    ]
  },
  {
    id: "2",
    title: "Advanced TypeScript Patterns",
    description: "Deep dive into TypeScript advanced features and design patterns for scalable applications.",
    instructor: "Mike Chen",
    instructorAvatar: "/instructor-mike.png",
    price: 79.99,
    rating: 4.9,
    reviewCount: 892,
    duration: "8 hours",
    level: "Advanced",
    category: "Programming",
    thumbnail: "/typescript-course-thumbnail.png",
    enrolled: 2341,
    tags: ["TypeScript", "JavaScript", "Programming"],
    createdAt: new Date("2024-02-01"),
    lessons: [
      {
        id: "2-1",
        title: "Advanced Types",
        duration: "18:20",
        videoUrl: "/placeholder-video.mp4"
      }
    ]
  },
  {
    id: "3",
    title: "UI/UX Design Fundamentals",
    description: "Learn the principles of user interface and user experience design.",
    instructor: "Emma Wilson",
    instructorAvatar: "/instructor-emma.png",
    price: 69.99,
    rating: 4.7,
    reviewCount: 567,
    duration: "10 hours",
    level: "Beginner",
    category: "Design",
    thumbnail: "/ui-ux-design-course.png",
    enrolled: 3456,
    tags: ["UI", "UX", "Design", "Figma"],
    createdAt: new Date("2024-01-20"),
    lessons: []
  }
]

export const mockCategories: Category[] = [
  { id: "1", name: "Web Development", icon: "💻", courseCount: 45 },
  { id: "2", name: "Design", icon: "🎨", courseCount: 32 },
  { id: "3", name: "Programming", icon: "⚡", courseCount: 28 },
  { id: "4", name: "Data Science", icon: "📊", courseCount: 19 },
  { id: "5", name: "Mobile Development", icon: "📱", courseCount: 23 },
  { id: "6", name: "DevOps", icon: "🔧", courseCount: 15 }
]
