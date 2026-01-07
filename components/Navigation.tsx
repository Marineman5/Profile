import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex gap-6">
          <Link
            href="/"
            className="text-gray-900 hover:text-gray-700 transition-colors"
          >
            Top
          </Link>
          <Link
            href="/posts"
            className="text-gray-900 hover:text-gray-700 transition-colors"
          >
            Posts
          </Link>
        </div>
      </div>
    </nav>
  );
}

