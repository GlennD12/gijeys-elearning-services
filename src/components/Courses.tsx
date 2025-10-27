import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Star, Users, Clock } from "lucide-react";

const courses = [
  {
    title: "Web Development Masterclass",
    description: "Master modern web development with React, Node.js, and advanced JavaScript techniques.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTQ4MzAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Technology",
    rating: 4.9,
    students: 12500,
    duration: "42 hours",
    price: "$99"
  },
  {
    title: "Business Strategy & Leadership",
    description: "Develop essential business skills and leadership qualities to advance your career.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjE0NzE3OTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Business",
    rating: 4.8,
    students: 8400,
    duration: "28 hours",
    price: "$89"
  },
  {
    title: "UI/UX Design Complete Course",
    description: "Learn the fundamentals of user experience and interface design with hands-on projects.",
    image: "https://images.unsplash.com/photo-1611241893603-3c359704e0ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjE0OTUzNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Design",
    rating: 4.9,
    students: 9800,
    duration: "35 hours",
    price: "$79"
  }
];

export function Courses() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl mb-4 dark:text-white">Popular Courses</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Start learning with our most popular and highly-rated courses
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 dark:bg-gray-900 dark:border-gray-700">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100">
                  {course.category}
                </Badge>
              </div>
              
              <CardHeader>
                <CardTitle className="dark:text-white">{course.title}</CardTitle>
                <CardDescription className="dark:text-gray-400">{course.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="flex items-center justify-between">
                <span className="text-2xl text-blue-600 dark:text-blue-400">{course.price}</span>
                <Button className="bg-blue-600 hover:bg-blue-700">Enroll Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
}
