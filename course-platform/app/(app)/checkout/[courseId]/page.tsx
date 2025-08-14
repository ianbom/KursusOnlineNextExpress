import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Users, Shield, CreditCard, PlayCircle } from 'lucide-react'
import { Course } from "@/lib/interfaces/course";
import { notFound } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PaymentButton from "@/components/pay-button"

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

interface CheckoutPageProps {
  params: {
    courseId: string
  }
}

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const course = await getCourseById(params.courseId)
  if (!course) {
    notFound();
  }

  // const tax = course.price * 0.1
  // const total = course.price + tax

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navigation  />
      
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold text-white">Checkout</h1>
            <p className="text-zinc-400">Complete your purchase to start learning</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Order Summary */}
            <div className="lg:col-span-2">
              <Card className="border-zinc-800 bg-zinc-900">
                <CardHeader>
                  <CardTitle className="text-white">Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4">
                    <div className="aspect-video w-32 overflow-hidden rounded-lg">
                      <Image
                        src={course.thumbnailUrl || "/placeholder.svg"}
                        alt={course.title}
                        width={128}
                        height={72}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2 text-lg font-semibold text-white">{course.title}</h3>
                      <p className="mb-2 text-sm text-zinc-400">by {course.author.name}</p>
                      
                      <div className="mb-3 flex flex-wrap gap-2">
                        {course.categories.map(cat => (
                          <Badge key={cat.id} variant="secondary" className="bg-zinc-800">
                            {cat.name}
                          </Badge>
                        ))}
                    
                      </div>

                      <div className="flex items-center space-x-4 text-sm text-zinc-400">
                       
                        <div className="flex items-center">
                          <Clock className="mr-1 h-4 w-4" />
                          <span>{course.courseItems.length} Video Pembelajaran</span>
                        </div>
                        
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">{formatPrice(course.price)}</div>
                    
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-zinc-800 bg-zinc-900 mt-2">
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

            {/* Price Breakdown */}
            <div>
              <Card className="sticky top-8 border-zinc-800 bg-zinc-900">
                <CardHeader>
                  <CardTitle className="text-white">Price Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Course Price</span>
                    <span className="text-white">{formatPrice(course.price)}</span>
                  </div>
                  
                  {/* <div className="flex justify-between">
                    <span className="text-zinc-400">Tax</span>
                    <span className="text-white">${tax.toFixed(2)}</span>
                  </div> */}
                  
                  <Separator className="bg-zinc-800" />
                  
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-white">Total</span>
                    <span className="text-white">{formatPrice(course.price)}</span>
                  </div>

                    <PaymentButton courseId={course.id} />

                  <div className="flex items-center justify-center space-x-2 text-sm text-zinc-400">
                    <Shield className="h-4 w-4" />
                    <span>Secure payment with 256-bit SSL encryption</span>
                  </div>

                  <div className="rounded-lg bg-zinc-800 p-4">
                    <h4 className="mb-2 font-medium text-white">30-Day Money Back Guarantee</h4>
                    <p className="text-sm text-zinc-400">
                      Not satisfied? Get a full refund within 30 days of purchase.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
