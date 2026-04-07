import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h1 className="text-6xl font-bold tracking-tight text-gray-900 mb-6">
            Testertemp
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-xl mx-auto">
            A modern web app built with Next.js, TypeScript, Tailwind CSS, and Supabase.
            Get started fast and scale further.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/about"
              className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Learn More
            </Link>
            <Link
              href="https://github.com"
              className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              View on GitHub
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500 border-t border-gray-200">
        © {new Date().getFullYear()} Testertemp. Built with Next.js & Supabase.
      </footer>
    </div>
  );
}
