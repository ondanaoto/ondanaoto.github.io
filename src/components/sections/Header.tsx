import { Link } from "react-router";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link
            to="/"
            className="text-sm tracking-tight flex items-baseline gap-2"
          >
            <span className="font-bold">恩田 直登</span>
            <span className="hidden sm:inline text-muted-foreground">
              ソフトウェア開発・数学オンライン授業承ります！
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/hiit"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              HIIT
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
