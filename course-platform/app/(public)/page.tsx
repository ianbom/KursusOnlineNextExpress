import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { CourseCard } from "@/components/course-card"
import { mockCourses, mockCategories } from "@/lib/placeholder-data"
import { ArrowRight, Play, Star, Users, BookOpen } from 'lucide-react'

export default function HomePage() {
  const featuredCourses = mockCourses.slice(0, 3)

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 py-20 sm:py-32">
        <div className="absolute inset-0 bg-[url('/abstract-geometric-flow.png')] opacity-5" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Learn Without
              <span className="bg-gradient-to-r from-primary to-green-400 bg-clip-text text-transparent">
                {' '}Limits
              </span>
            </h1>
            <p className="mb-8 text-xl text-zinc-300 sm:text-2xl">
              Discover thousands of courses from expert instructors and advance your career with hands-on learning.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild className="text-lg">
                <Link href="/courses">
                  Browse Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg border-zinc-700 bg-transparent hover:bg-zinc-800">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-zinc-800 bg-zinc-950 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-white">10,000+</div>
              <div className="text-zinc-400">Students Enrolled</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-white">500+</div>
              <div className="text-zinc-400">Expert Instructors</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-white">1,200+</div>
              <div className="text-zinc-400">Courses Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-zinc-950 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              Featured Courses
            </h2>
            <p className="text-xl text-zinc-400">
              Start learning with our most popular courses
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))} */}
          </div>
          
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" asChild className="border-zinc-700 bg-transparent hover:bg-zinc-800">
              <Link href="/courses">
                View All Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-t border-zinc-800 bg-zinc-950 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              Explore Categories
            </h2>
            <p className="text-xl text-zinc-400">
              Find courses in your area of interest
            </p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mockCategories.map((category) => (
              <Card key={category.id} className="group cursor-pointer border-zinc-800 bg-zinc-900 transition-all hover:border-zinc-700 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 text-4xl">{category.icon}</div>
                  <h3 className="mb-2 text-xl font-semibold text-white group-hover:text-primary">
                    {category.name}
                  </h3>
                  <p className="text-zinc-400">
                    {category.courseCount} courses available
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/10 to-green-400/10 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              Ready to Start Learning?
            </h2>
            <p className="mb-8 text-xl text-zinc-300">
              Join thousands of students already learning on LearnHub
            </p>
            <Button size="lg" asChild className="text-lg">
              <Link href="/sign-up">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">LearnHub</h3>
              <p className="text-zinc-400">
                The best platform for online learning and skill development.
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Courses</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="/courses" className="hover:text-white">Browse All</Link></li>
                <li><Link href="/courses" className="hover:text-white">Web Development</Link></li>
                <li><Link href="/courses" className="hover:text-white">Design</Link></li>
                <li><Link href="/courses" className="hover:text-white">Programming</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Support</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="#" className="hover:text-white">Help Center</Link></li>
                <li><Link href="#" className="hover:text-white">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold text-white">Company</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="#" className="hover:text-white">About</Link></li>
                <li><Link href="#" className="hover:text-white">Careers</Link></li>
                <li><Link href="#" className="hover:text-white">Blog</Link></li>
                <li><Link href="#" className="hover:text-white">Press</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-400">
            <p>&copy; 2024 LearnHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
