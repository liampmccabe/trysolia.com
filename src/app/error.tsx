"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-light-900 mb-4">
          Something went wrong
        </h2>
        <p className="text-light-600 mb-8 max-w-md mx-auto">
          We encountered an unexpected error. Please try again or contact
          support if the problem persists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-coral-500 text-white font-medium hover:bg-coral-600 transition-colors"
          >
            Try Again
          </button>
          <a
            href="mailto:support@trysolia.com"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-200 text-light-900 font-medium hover:bg-light-300 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </main>
  );
}
