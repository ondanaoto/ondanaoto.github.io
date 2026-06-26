import { Link } from "react-router";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="text-sm font-bold tracking-tight">
            Naoto Onda
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/math4x/log"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Log
            </Link>
            <Link
              to="/hiit"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              HIIT
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
