import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-coral-500 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-light-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-light-600 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-coral-500 text-white font-medium hover:bg-coral-600 transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-200 text-light-900 font-medium hover:bg-light-300 transition-colors"
          >
            Read Our Blog
          </Link>
        </div>
      </div>
    </main>
  );
}
