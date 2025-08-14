"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { CourseCard } from "@/components/course-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, SlidersHorizontal } from 'lucide-react'
import { useCourses } from "@/hooks/useCourses"

export default function CoursesPage() {
  const [showFilters, setShowFilters] = useState(false);
  

  const {
    courses: allCourses,
    categories,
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
  } = useCourses();

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-950">
        <Navigation />
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-3xl font-bold text-white">Error Loading Courses</h1>
            <p className="text-red-400 mb-4">{error}</p>
            <Button 
              onClick={() => window.location.reload()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Try Again
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-4 text-3xl font-bold text-white">All Courses</h1>
          <p className="text-zinc-400">
            {isLoading ? 'Loading courses...' : `Discover ${Array.isArray(allCourses) ? allCourses.length : 0} courses to advance your skills`}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-400"
                disabled={isLoading}
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="border-zinc-700 bg-transparent hover:bg-zinc-800 lg:hidden"
              disabled={isLoading}
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Desktop Filters */}
          <div className="hidden gap-4 lg:flex">
            <Select value={selectedCategory} onValueChange={setSelectedCategory} disabled={isLoading}>
              <SelectTrigger className="w-48 bg-zinc-900 border-zinc-800">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.name} value={category.name}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={priceRange} onValueChange={setPriceRange} disabled={isLoading}>
              <SelectTrigger className="w-48 bg-zinc-900 border-zinc-800">
                <SelectValue placeholder="Price" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800">
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="under100">Under Rp100k</SelectItem>
                <SelectItem value="100to500">Rp100k - Rp500k</SelectItem>
                <SelectItem value="over500">Over Rp500k</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <Card className="border-zinc-800 bg-zinc-900 lg:hidden">
              <CardContent className="p-4 space-y-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory} disabled={isLoading}>
                  <SelectTrigger className="bg-zinc-800 border-zinc-700">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800">
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.name} value={category.name}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={priceRange} onValueChange={setPriceRange} disabled={isLoading}>
                  <SelectTrigger className="bg-zinc-800 border-zinc-700">
                    <SelectValue placeholder="Price" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800">
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="under100">Under Rp100k</SelectItem>
                    <SelectItem value="100to500">Rp100k - Rp500k</SelectItem>
                    <SelectItem value="over500">Over Rp500k</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-zinc-400">
            {isLoading 
              ? 'Loading...' 
              : `${filteredCourses.length} course${filteredCourses.length !== 1 ? 's' : ''} found`
            }
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedCategory !== "all" && (
              <Badge variant="secondary" className="bg-zinc-800">
                {selectedCategory}
                <button
                  onClick={() => setSelectedCategory("all")}
                  className="ml-2 text-zinc-400 hover:text-white"
                >
                  ×
                </button>
              </Badge>
            )}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="border-zinc-800 bg-zinc-900 animate-pulse">
                <div className="aspect-video bg-zinc-800"></div>
                <CardContent className="p-4">
                  <div className="h-4 bg-zinc-800 rounded mb-2"></div>
                  <div className="h-6 bg-zinc-800 rounded mb-2"></div>
                  <div className="h-4 bg-zinc-800 rounded mb-3"></div>
                  <div className="h-4 bg-zinc-800 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Course Grid */}
        {!isLoading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard 
                key={course.id} 
                course={course} 
                isPurchased={isCoursesPurchased(course.id)}
              />
            ))}
          </div>
        )}

        {!isLoading && filteredCourses.length === 0 && Array.isArray(allCourses) && allCourses.length > 0 && (
          <div className="py-12 text-center">
            <p className="text-xl text-zinc-400">No courses found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("all")
                setPriceRange("all")
              }}
              className="mt-4 border-zinc-700 bg-transparent hover:bg-zinc-800"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {!isLoading && Array.isArray(allCourses) && allCourses.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-xl text-zinc-400">No courses available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  )
}