import { BookOpen, Users, Award, Clock, Video, MessageCircle } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Comprehensive Curriculum",
    description: "Access a vast library of courses covering technology, business, design, and more."
  },
  {
    icon: Users,
    title: "Expert Instructors",
    description: "Learn from industry professionals with years of real-world experience."
  },
  {
    icon: Video,
    title: "HD Video Content",
    description: "Crystal-clear video lessons optimized for learning on any device."
  },
  {
    icon: Clock,
    title: "Learn at Your Pace",
    description: "Study on your schedule with lifetime access to course materials."
  },
  {
    icon: MessageCircle,
    title: "Community Support",
    description: "Connect with peers and instructors in our vibrant learning community."
  },
  {
    icon: Award,
    title: "Certificates",
    description: "Earn recognized certificates upon successful course completion."
  }
];

export function Features() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl mb-4 dark:text-white">Why Choose Our Platform?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            We provide everything you need to succeed in your learning journey
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg dark:bg-gray-800 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl mb-2 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
