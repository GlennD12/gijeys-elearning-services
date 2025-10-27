import { Button } from "./ui/button";
import { GraduationCap, Menu, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <span className="text-xl dark:text-white">LearnHub</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#courses" className="hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-500">Courses</a>
            <a href="#features" className="hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-500">Features</a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-500">Pricing</a>
            <a href="#about" className="hover:text-blue-600 transition-colors dark:text-gray-300 dark:hover:text-blue-500">About</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={toggleTheme}
              className="hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </Button>
            <Button variant="ghost" className="hidden md:inline-flex dark:text-gray-300 dark:hover:bg-gray-800">
              Sign In
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Get Started
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden dark:text-gray-300 dark:hover:bg-gray-800">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
