
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlayCircle, Download, Award } from 'lucide-react';
import { Course } from "@/lib/interfaces/course";
import { CourseOrderButton } from "@/components/course-order-button";

interface ApiResponse<T> {
  status: string;
  data: T;
}

async function getCourseById(courseId: string): Promise<Course | null> {
  try {
    const res = await fetch(`http://localhost:3000/api/course/${courseId}`, { 
      next: { revalidate: 60 } 
    });
    
    if (!res.ok) {
      if (res.status === 404) notFound();
      throw new Error("Gagal mengambil kursus");
    }
    
    const result: ApiResponse<Course> = await res.json();
    return result.data;
  } catch (error) {
    console.error("Error fetching course:", error);
    return null;
  }
}

// --- Helper untuk Format Harga ---
const formatPrice = (price: number) => {
  if (price === 0) return "Gratis";
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};

// --- Helper untuk Format Tanggal ---
const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(dateString));
};


// --- Komponen Halaman (Async) ---
interface CourseDetailPageProps {
  params: { courseId: string };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const course = await getCourseById(params.courseId);

  // console.log('Course data:', course);
  
  // Jika kursus tidak ditemukan atau terjadi error, tampilkan halaman 404
  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Konten Utama */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <div className="mb-4 flex flex-wrap gap-2">
                {course.categories.map(cat => (
                  <Badge key={cat.id} variant="secondary" className="bg-zinc-800">
                    {cat.name}
                  </Badge>
                ))}
              </div>
              
              <h1 className="mb-4 text-3xl font-bold text-white lg:text-4xl">
                {course.title}
              </h1>
              
              <p className="mb-6 text-lg text-zinc-300">
                {course.description}
              </p>

              <div className="flex items-center space-x-4 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage 
                    src={course.author.profilePictureUrl || "/placeholder.svg"} 
                    alt={course.author.name} 
                  />
                  <AvatarFallback>
                    {course.author.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-white">{course.author.name}</p>
                  <p className="text-sm text-zinc-400">Instruktur Kursus</p>
                </div>
              </div>

              <div className="text-sm text-zinc-500 mb-6">
                Dibuat pada: {formatDate(course.createdAt)}
                {course.updatedAt !== course.createdAt && (
                  <span> • Diperbarui: {formatDate(course.updatedAt)}</span>
                )}
              </div>
            </div>

            <div className="mb-8 aspect-video overflow-hidden rounded-lg">
              <Image
                src={course.thumbnailUrl || "/placeholder.svg"}
                alt={course.title}
                width={800}
                height={450}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            <Card className="border-zinc-800 bg-zinc-900">
              <CardHeader>
                <CardTitle className="text-white">Kurikulum Kursus</CardTitle>
                <p className="text-zinc-400">
                  {course.courseItems.length} materi pembelajaran
                </p>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full" defaultValue="section-1">
                  <AccordionItem value="section-1" className="border-zinc-800">
                    <AccordionTrigger className="text-white hover:text-primary">
                      <div className="flex items-center justify-between w-full mr-4">
                        <span>Materi Pembelajaran</span>
                        <span className="text-sm text-zinc-400">
                          {course.courseItems.length} video
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 pt-2">
                        {course.courseItems
                          .sort((a, b) => a.position - b.position)
                          .map((item, index) => (
                            <div key={item.id} className="flex items-center justify-between rounded-lg bg-zinc-800 p-3">
                              <div className="flex items-center space-x-3">
                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-700 text-xs text-zinc-300">
                                  {index + 1}
                                </div>
                                <PlayCircle className="h-5 w-5 text-zinc-400 flex-shrink-0" />
                                <div>
                                  <p className="font-medium text-white">{item.title}</p>
                                  {item.description && (
                                    <p className="text-sm text-zinc-400 mt-1">{item.description}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <Card className="sticky top-8 border-zinc-800 bg-zinc-900">
              <CardContent className="p-6">
                <div className="mb-6 text-center">
                  <span className="text-3xl font-bold text-white">
                    {formatPrice(course.price)}
                  </span>
                </div>
                
                <CourseOrderButton courseId={course.id} price={course.price}/>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Materi</span>
                    <span className="text-white">{course.courseItems.length} video</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Kategori</span>
                    <span className="text-white">{course.categories.length}</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-zinc-800">
                  <h4 className="mb-3 font-medium text-white">Kursus ini sudah termasuk:</h4>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    <li className="flex items-center">
                      <PlayCircle className="mr-2 h-4 w-4 text-zinc-400" />
                      <span>{course.courseItems.length} video pembelajaran</span>
                    </li>
                    <li className="flex items-center">
                      <Download className="mr-2 h-4 w-4 text-zinc-400" />
                      <span>Sumber daya dapat diunduh</span>
                    </li>
                    <li className="flex items-center">
                      <Award className="mr-2 h-4 w-4 text-zinc-400" />
                      <span>Sertifikat penyelesaian</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}