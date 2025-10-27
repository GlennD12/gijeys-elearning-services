import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Developer",
    content: "The courses on this platform helped me transition into a tech career. The instructors are knowledgeable and the content is always up-to-date.",
    rating: 5,
    initials: "SJ"
  },
  {
    name: "Michael Chen",
    role: "Business Analyst",
    content: "Excellent learning experience! The flexible schedule allowed me to learn while working full-time. Highly recommend to anyone looking to upskill.",
    rating: 5,
    initials: "MC"
  },
  {
    name: "Emily Rodriguez",
    role: "UX Designer",
    content: "The UI/UX course was comprehensive and practical. I was able to apply what I learned immediately in my projects. Worth every penny!",
    rating: 5,
    initials: "ER"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl mb-4 dark:text-white">What Our Students Say</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Join thousands of satisfied learners who have transformed their careers
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 dark:border-gray-700 dark:bg-gray-800">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6">{testimonial.content}</p>
                
                <div className="flex items-center gap-3">
                  <Avatar className="bg-blue-600">
                    <AvatarFallback>{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="dark:text-white">{testimonial.name}</div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
