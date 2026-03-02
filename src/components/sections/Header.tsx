import { Link } from "react-router";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold">
              Welcome!
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex space-x-4">
              <Link
                to="/"
                className="text-muted-foreground hover:text-foreground"
              >
                Portfolio
              </Link>
              <Link
                to="/quiz"
                className="text-muted-foreground hover:text-foreground"
              >
                Quiz
              </Link>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
