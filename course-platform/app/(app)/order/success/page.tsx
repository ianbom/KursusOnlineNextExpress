"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { mockCourses } from "@/lib/placeholder-data"
import { CheckCircle, Download, Play } from 'lucide-react'

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const courseId = searchParams.get('courseId')
  const course = courseId ? mockCourses.find(c => c.id === courseId) : null

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <h1 className="mb-4 text-3xl font-bold text-white">Payment Successful!</h1>
            <p className="text-lg text-zinc-400">
              Thank you for your purchase. You now have access to your course.
            </p>
          </div>

          {course && (
            <Card className="mb-8 border-zinc-800 bg-zinc-900">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="aspect-video w-24 overflow-hidden rounded-lg">
                    <img
                      src={course.thumbnail || "/placeholder.svg"}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="mb-1 text-lg font-semibold text-white">{course.title}</h3>
                    <p className="text-sm text-zinc-400">by {course.instructor}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-white">${course.price}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-4">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href={course ? `/courses/${course.id}/learn` : "/dashboard"}>
                <Play className="mr-2 h-5 w-5" />
                Start Learning
              </Link>
            </Button>
            
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Button variant="outline" asChild className="border-zinc-700 bg-transparent hover:bg-zinc-800">
                <Link href="/dashboard">
                  Go to Dashboard
                </Link>
              </Button>
              <Button variant="outline" className="border-zinc-700 bg-transparent hover:bg-zinc-800">
                <Download className="mr-2 h-4 w-4" />
                Download Receipt
              </Button>
            </div>
          </div>

          <div className="mt-12 rounded-lg bg-zinc-900 p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">What's Next?</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="text-center">
                <div className="mb-2 text-2xl">📚</div>
                <h4 className="mb-1 font-medium text-white">Access Course</h4>
                <p className="text-sm text-zinc-400">Start learning immediately</p>
              </div>
              <div className="text-center">
                <div className="mb-2 text-2xl">🏆</div>
                <h4 className="mb-1 font-medium text-white">Earn Certificate</h4>
                <p className="text-sm text-zinc-400">Complete to get certified</p>
              </div>
              <div className="text-center">
                <div className="mb-2 text-2xl">💬</div>
                <h4 className="mb-1 font-medium text-white">Join Community</h4>
                <p className="text-sm text-zinc-400">Connect with other learners</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
