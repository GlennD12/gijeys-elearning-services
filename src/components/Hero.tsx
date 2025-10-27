import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { GraduationCap, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 pt-20 pb-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <GraduationCap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-blue-600 dark:text-blue-400">Learn Anytime, Anywhere</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl dark:text-white">
              Transform Your Future with <span className="text-blue-600 dark:text-blue-400">Expert-Led Courses</span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Access world-class learning experiences from industry experts. Build skills that matter with our comprehensive eLearning platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Get Started Free
              </Button>
              <Button size="lg" variant="outline" className="gap-2 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                <Play className="w-5 h-5" />
                Watch Demo
              </Button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl dark:text-white">500+</div>
                <p className="text-gray-600 dark:text-gray-400">Expert Courses</p>
              </div>
              <div className="h-12 w-px bg-gray-300 dark:bg-gray-600" />
              <div>
                <div className="text-3xl dark:text-white">50K+</div>
                <p className="text-gray-600 dark:text-gray-400">Active Students</p>
              </div>
              <div className="h-12 w-px bg-gray-300 dark:bg-gray-600" />
              <div>
                <div className="text-3xl dark:text-white">4.8/5</div>
                <p className="text-gray-600 dark:text-gray-400">Average Rating</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-3xl blur-3xl" />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1613151096599-b234757eb4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMHN0dWRlbnR8ZW58MXx8fHwxNzYxNDk4MjU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Online learning"
              className="relative rounded-3xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
