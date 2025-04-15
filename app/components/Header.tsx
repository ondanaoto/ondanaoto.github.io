import Link from "next/link";

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold">
              Welcome!
            </Link>
          </div>
          <nav className="hidden md:flex space-x-4">
            <Link href="/" className="text-gray-700 hover:text-gray-900">
              Portfolio
            </Link>
            <Link href="/quiz" className="text-gray-700 hover:text-gray-900">
              Quiz
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
