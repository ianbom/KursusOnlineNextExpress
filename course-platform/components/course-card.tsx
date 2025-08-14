import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, User, CheckCircle, Play, BookOpen } from 'lucide-react'
import { Course } from "@/lib/interfaces/course"

interface CourseCardProps {
  course: Course
  showProgress?: boolean
  progress?: number
  isPurchased?: boolean
}

export function CourseCard({ 
  course, 
  showProgress = false, 
  progress = 0, 
  isPurchased = false 
}: CourseCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Different styles based on purchase status
  const cardStyles = isPurchased 
    ? "group overflow-hidden border-emerald-600/30 bg-gradient-to-br from-emerald-950/50 to-zinc-900 transition-all hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10"
    : "group overflow-hidden border-zinc-800 bg-zinc-900 transition-all hover:border-zinc-700 hover:shadow-lg"

  return (
    <Card className={cardStyles}>
      <Link href={`/courses/${course.id}`}>
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={course.thumbnailUrl || "/placeholder.svg"}
            alt={course.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = "/placeholder.svg"
            }}
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100" />
          
          {/* Purchased overlay */}
          {isPurchased && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-emerald-600 text-white text-xs flex items-center gap-1">
                <CheckCircle className="h-3 w-3" />
                Owned
              </Badge>
            </div>
          )}
        </div>
      </Link>
      
      <CardContent className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <div className="flex flex-wrap gap-1">
            {course.categories.slice(0, 2).map((category) => (
              <Badge 
                key={category.id} 
                variant="secondary" 
                className={isPurchased 
                  ? "bg-emerald-800/50 text-emerald-300 text-xs border border-emerald-700/30" 
                  : "bg-zinc-800 text-zinc-300 text-xs"
                }
              >
                {category.name}
              </Badge>
            ))}
            {course.categories.length > 2 && (
              <Badge 
                variant="secondary" 
                className={isPurchased 
                  ? "bg-emerald-800/50 text-emerald-300 text-xs border border-emerald-700/30" 
                  : "bg-zinc-800 text-zinc-300 text-xs"
                }
              >
                +{course.categories.length - 2}
              </Badge>
            )}
          </div>
          {course.price === 0 && !isPurchased && (
            <Badge className="bg-green-600 text-white text-xs">
              Free
            </Badge>
          )}
        </div>
        
        <Link href={`/courses/${course.id}`}>
          <h3 className={`mb-2 line-clamp-2 text-lg font-semibold transition-colors ${
            isPurchased 
              ? "text-white group-hover:text-emerald-400" 
              : "text-white group-hover:text-primary"
          }`}>
            {course.title}
          </h3>
        </Link>
        
        <p className="mb-3 line-clamp-2 text-sm text-zinc-400">
          {course.description}
        </p>
        
        <div className="mb-3 flex items-center text-sm text-zinc-400">
          <User className="mr-1 h-4 w-4" />
          <span>{course.author.name}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm text-zinc-400">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Clock className="mr-1 h-4 w-4" />
              <span>{formatDate(course.createdAt)}</span>
            </div>
          </div>
        </div>
        
        {showProgress && isPurchased && (
          <div className="mt-3">
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-zinc-400">Progress</span>
              <span className="text-emerald-400 font-medium">{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
              <div 
                className="h-full bg-emerald-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <div className="flex w-full items-center justify-between">
          {isPurchased ? (
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
                <span className="text-emerald-400 font-semibold">Purchased</span>
              </div>
              <Link href={`/courses/${course.id}/learn`}>
                <Button 
                  size="sm" 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  <Play className="mr-1 h-4 w-4" />
                  Continue
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex w-full items-center justify-between">
              <div className="flex items-center space-x-2">
                {course.price === 0 ? (
                  <span className="text-2xl font-bold text-green-400">Free</span>
                ) : (
                  <span className="text-2xl font-bold text-white">{formatPrice(course.price)}</span>
                )}
              </div>
              <Link href={`/courses/${course.id}`}>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-zinc-700 bg-transparent hover:bg-zinc-800"
                >
                  <BookOpen className="mr-1 h-4 w-4" />
                  View Details
                </Button>
              </Link>
            </div>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}