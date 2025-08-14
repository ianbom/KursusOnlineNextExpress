import { Navigation } from "@/components/navigation"
import { CourseCard } from "@/components/course-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { mockCourses, mockUser } from "@/lib/placeholder-data"
import { BookOpen, Clock, Award, TrendingUp } from 'lucide-react'
import Link from "next/link"
import Cookies from 'js-cookie';

export default function DashboardPage() {
  
  const enrolledCourses = mockCourses.filter(course => 
    mockUser.enrolledCourses.includes(course.id)
  ) 

  const courseProgress = {
    "1": 65,
    "2": 30
  }

  return (
    
    <div className="min-h-screen bg-zinc-950">
      <Navigation isAuthenticated={true} />
      
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-white">
            Welcome back, {mockUser.name}!
          </h1>
          <p className="text-zinc-400">
            Continue your learning journey
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-zinc-800 bg-zinc-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">Enrolled Courses</p>
                  <p className="text-2xl font-bold text-white">{enrolledCourses.length}</p>
                </div>
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">Hours Learned</p>
                  <p className="text-2xl font-bold text-white">24.5</p>
                </div>
                <Clock className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">Certificates</p>
                  <p className="text-2xl font-bold text-white">2</p>
                </div>
                <Award className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">Avg. Progress</p>
                  <p className="text-2xl font-bold text-white">47%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Continue Learning */}
        <div className="mb-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Continue Learning</h2>
            <Button variant="outline" asChild className="border-zinc-700 bg-transparent hover:bg-zinc-800">
              <Link href="/courses">Browse More Courses</Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {enrolledCourses.map((course) => (
              <Card key={course.id} className="border-zinc-800 bg-zinc-900">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="aspect-video w-24 overflow-hidden rounded-lg">
                      <img
                        src={course.thumbnail || "/placeholder.svg"}
                        alt={course.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2 font-semibold text-white">{course.title}</h3>
                      <p className="mb-3 text-sm text-zinc-400">{course.instructor}</p>
                      
                      <div className="mb-3">
                        <div className="mb-1 flex justify-between text-sm">
                          <span className="text-zinc-400">Progress</span>
                          <span className="text-white">{courseProgress[course.id as keyof typeof courseProgress]}%</span>
                        </div>
                        <Progress 
                          value={courseProgress[course.id as keyof typeof courseProgress]} 
                          className="h-2 bg-zinc-800"
                        />
                      </div>
                      
                      <Button size="sm" asChild>
                        <Link href={`/courses/${course.id}/learn`}>
                          Continue Learning
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="border-zinc-800 bg-zinc-900">
          <CardHeader>
            <CardTitle className="text-white">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  action: "Completed lesson",
                  course: "Complete React Development Course",
                  lesson: "Components and JSX",
                  time: "2 hours ago"
                },
                {
                  action: "Started course",
                  course: "Advanced TypeScript Patterns",
                  lesson: "Advanced Types",
                  time: "1 day ago"
                },
                {
                  action: "Earned certificate",
                  course: "JavaScript Fundamentals",
                  lesson: "Course Completion",
                  time: "3 days ago"
                }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between border-b border-zinc-800 pb-4 last:border-b-0 last:pb-0">
                  <div>
                    <p className="font-medium text-white">{activity.action}</p>
                    <p className="text-sm text-zinc-400">{activity.course} • {activity.lesson}</p>
                  </div>
                  <span className="text-sm text-zinc-400">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
