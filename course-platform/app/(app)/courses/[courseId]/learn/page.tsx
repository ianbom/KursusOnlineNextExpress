"use client"

import { useState, useEffect, useRef } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Pause, SkipBack, SkipForward, Volume2, Settings, CheckCircle, Circle, Download, FileText, Loader2 } from 'lucide-react'
import Cookies from 'js-cookie';

interface CourseItem {
  id: string
  position: number
  title: string
  description: string
  youtubeUrl: string
  durationInSeconds: number
  courseId: string
  createdAt: string
  updatedAt: string
}

interface Category {
  id: string
  name: string
  createdAt: string
}

interface Author {
  id: string
  name: string
  email: string
  role: string
  profilePictureUrl: string | null
  createdAt: string
  updatedAt: string
}

interface Course {
  id: string
  title: string
  description: string
  price: number
  thumbnailUrl: string
  authorId: string
  createdAt: string
  updatedAt: string
  categories: Category[]
  courseItems: CourseItem[]
  author: Author
}

interface ApiResponse {
  status: string
  data: Course
}

interface CoursePlayerPageProps {
  params: {
    courseId: string
  }
}

// Utility function untuk extract YouTube video ID
const extractYouTubeId = (url: string): string | null => {
  if (!url) return null
  
  // Handle different YouTube URL formats
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/  // Direct video ID
  ]
  
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  
  return null
}

// Utility function untuk format durasi
const formatDuration = (durationInSeconds: number): string => {
  const minutes = Math.floor(durationInSeconds / 60)
  const seconds = durationInSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

// Utility function untuk menghitung total durasi course
const calculateTotalDuration = (courseItems: CourseItem[]): string => {
  const totalSeconds = courseItems.reduce((total, item) => total + item.durationInSeconds, 0)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }
  return `${minutes}m`
}

// YouTube Player Component
const YouTubePlayer = ({ videoId, onReady }: { videoId: string | null, onReady?: () => void }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (onReady) {
      onReady()
    }
  }, [videoId, onReady])

  if (!videoId) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="mb-4 text-6xl text-white">📹</div>
          <p className="text-white">No valid YouTube URL found</p>
          <p className="text-zinc-400 text-sm mt-2">Please check the video URL</p>
        </div>
      </div>
    )
  }

  return (
    <iframe
      ref={iframeRef}
      className="absolute inset-0 w-full h-full"
      src={`https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0&modestbranding=1`}
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  )
}

export default function CoursePlayerPage({ params }: CoursePlayerPageProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0)
  const [course, setCourse] = useState<Course | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [videoLoading, setVideoLoading] = useState(false)
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())

  // Fetch course data from API
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const token = Cookies.get('authToken')
        
        if (!token) {
          throw new Error('Authentication token not found')
        }

        const response = await fetch(`http://localhost:3000/api/profile/${params.courseId}/learn-course`, {
          method: 'GET',
          headers: {
           'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const result: ApiResponse = await response.json()
        
        if (result.status === 'success') {
          setCourse(result.data)
        } else {
          throw new Error('Failed to fetch course data')
        }
      } catch (err) {
        console.error('Error fetching course:', err)
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchCourse()
  }, [params.courseId])

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950">
        <Navigation />
        <div className="container mx-auto px-4 py-20 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-white mx-auto mb-4" />
            <h1 className="text-xl font-semibold text-white">Loading course...</h1>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error || !course) {
    return (
      <div className="min-h-screen bg-zinc-950">
        <Navigation />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            {error || 'Course not found'}
          </h1>
          <Button 
            onClick={() => window.location.reload()} 
            variant="outline"
            className="border-zinc-700 text-white hover:bg-zinc-800"
          >
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  // Sort course items by position
  const sortedCourseItems = [...course.courseItems].sort((a, b) => a.position - b.position)
  const currentLesson = sortedCourseItems[currentLessonIndex]
  const progress = ((currentLessonIndex + 1) / sortedCourseItems.length) * 100
  const totalDuration = calculateTotalDuration(sortedCourseItems)
  const currentVideoId = extractYouTubeId(currentLesson?.youtubeUrl)

  // Navigation functions
  const goToNextLesson = () => {
    if (currentLessonIndex < sortedCourseItems.length - 1) {
      markLessonAsCompleted(currentLesson.id)
      setCurrentLessonIndex(currentLessonIndex + 1)
      setVideoLoading(true)
    }
  }

  const goToPreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1)
      setVideoLoading(true)
    }
  }

  const markLessonAsCompleted = (lessonId: string) => {
    setCompletedLessons(prev => new Set([...prev, lessonId]))
  }

  const isLessonCompleted = (lessonId: string) => {
    return completedLessons.has(lessonId)
  }

  const handleVideoReady = () => {
    setVideoLoading(false)
  }

  const handleLessonSelect = (index: number) => {
    if (index !== currentLessonIndex) {
      setCurrentLessonIndex(index)
      setVideoLoading(true)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navigation />
      
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Main Video Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="relative aspect-video bg-black">
            {videoLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
                <Loader2 className="h-8 w-8 animate-spin text-white" />
              </div>
            )}
            
            <YouTubePlayer 
              videoId={currentVideoId} 
              onReady={handleVideoReady}
            />
            
          
          </div>

          {/* Course Info */}
          <div className="border-b border-zinc-800 bg-zinc-950 p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h1 className="mb-2 text-2xl font-bold text-white">{currentLesson?.title}</h1>
                <p className="text-zinc-400">{course.title}</p>
                <p className="text-sm text-zinc-500 mt-1">by {course.author.name}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="bg-zinc-800">
                  Lesson {currentLessonIndex + 1} of {sortedCourseItems.length}
                </Badge>
                {isLessonCompleted(currentLesson.id) && (
                  <Badge className="bg-green-600">
                    Completed
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="mb-4">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-zinc-400">Course Progress</span>
                <span className="text-white">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-zinc-800" />
            </div>
          </div>

          {/* Tabs Content */}
          <div className="flex-1 bg-zinc-950 p-6">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-zinc-900">
                <TabsTrigger value="description" className="data-[state=active]:bg-zinc-800">
                  Description
                </TabsTrigger>
                <TabsTrigger value="attachments" className="data-[state=active]:bg-zinc-800">
                  Attachments
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="description" className="mt-6">
                <Card className="border-zinc-800 bg-zinc-900">
                  <CardHeader>
                    <CardTitle className="text-white">About this lesson</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-zinc-300 mb-4">
                      {currentLesson?.description || course.description}
                    </p>

                    {currentLesson?.youtubeUrl && (
                      <div className="mb-6 p-4 bg-zinc-800 rounded-lg">
                        <h5 className="text-white font-medium mb-2">Video Source:</h5>
                        <p className="text-zinc-400 text-sm break-all">{currentLesson.youtubeUrl}</p>
                        {currentVideoId && (
                          <p className="text-green-400 text-sm mt-1">✓ Valid YouTube URL detected</p>
                        )}
                        {!currentVideoId && (
                          <p className="text-red-400 text-sm mt-1">⚠ Invalid YouTube URL format</p>
                        )}
                      </div>
                    )}
                    
                    <div className="mt-6">
                      <h4 className="mb-3 font-medium text-white">Course Information:</h4>
                      <ul className="space-y-2 text-zinc-300">
                        <li className="flex items-center">
                          <CheckCircle className="mr-2 h-4 w-4 text-primary" />
                          Lesson Duration: {formatDuration(currentLesson?.durationInSeconds || 0)}
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="mr-2 h-4 w-4 text-primary" />
                          Total Course Duration: {totalDuration}
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="mr-2 h-4 w-4 text-primary" />
                          Categories: {course.categories.map(cat => cat.name).join(', ')}
                        </li>
                        <li className="flex items-center">
                          <CheckCircle className="mr-2 h-4 w-4 text-primary" />
                          Instructor: {course.author.name}
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="attachments" className="mt-6">
                <Card className="border-zinc-800 bg-zinc-900">
                  <CardHeader>
                    <CardTitle className="text-white">Lesson Resources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {currentLesson?.youtubeUrl && (
                        <div className="flex items-center justify-between rounded-lg bg-zinc-800 p-3">
                          <div className="flex items-center space-x-3">
                            <Play className="h-5 w-5 text-zinc-400" />
                            <div>
                              <p className="font-medium text-white">Video Source</p>
                              <p className="text-sm text-zinc-400">YouTube URL</p>
                            </div>
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-zinc-700 bg-transparent hover:bg-zinc-700"
                            onClick={() => window.open(currentLesson.youtubeUrl, '_blank')}
                          >
                            <FileText className="mr-2 h-4 w-4" />
                            Open
                          </Button>
                        </div>
                      )}
                      
                      {/* Placeholder resources */}
                      {[
                        { name: "Lesson Notes.pdf", type: "pdf", size: "2.4 MB" },
                        { name: "Source Code.zip", type: "zip", size: "1.8 MB" },
                        { name: "Exercise Files.zip", type: "zip", size: "3.2 MB" }
                      ].map((file, index) => (
                        <div key={index} className="flex items-center justify-between rounded-lg bg-zinc-800 p-3">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-5 w-5 text-zinc-400" />
                            <div>
                              <p className="font-medium text-white">{file.name}</p>
                              <p className="text-sm text-zinc-400">{file.size}</p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="border-zinc-700 bg-transparent hover:bg-zinc-700">
                            <Download className="mr-2 h-4 w-4" />
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Sidebar - Lesson List */}
        <div className="w-80 border-l border-zinc-800 bg-zinc-950">
          <div className="border-b border-zinc-800 p-4">
            <h2 className="font-semibold text-white">Course Content</h2>
            <p className="text-sm text-zinc-400">
              {sortedCourseItems.length} lessons • {totalDuration}
            </p>
          </div>
          
          <div className="overflow-auto">
            {sortedCourseItems.map((lesson, index) => {
              const videoId = extractYouTubeId(lesson.youtubeUrl)
              const isCompleted = isLessonCompleted(lesson.id)
              const isCurrent = index === currentLessonIndex
              
              return (
                <div
                  key={lesson.id}
                  className={`cursor-pointer border-b border-zinc-800 p-4 transition-colors hover:bg-zinc-900 ${
                    isCurrent ? 'bg-zinc-900 border-l-4 border-l-primary' : ''
                  }`}
                  onClick={() => handleLessonSelect(index)}
                >
                  <div className="flex items-start space-x-3">
                    <div className="mt-1">
                      {isCompleted ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : isCurrent ? (
                        <Play className="h-5 w-5 text-primary" />
                      ) : (
                        <Circle className="h-5 w-5 text-zinc-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-medium ${
                        isCurrent ? 'text-white' : 'text-zinc-300'
                      }`}>
                        {lesson.title}
                      </h3>
                      <p className="text-sm text-zinc-400">
                        {formatDuration(lesson.durationInSeconds)}
                      </p>
                      {!videoId && (
                        <p className="text-xs text-red-400 mt-1">Invalid video URL</p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}