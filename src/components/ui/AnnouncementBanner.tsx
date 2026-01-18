"use client";

import { useState } from "react";
import Link from "next/link";

export function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-coral-600 via-coral-500 to-coral-600 text-white">
      <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-x-4 text-sm">
          <p className="flex items-center gap-2">
            <span className="hidden sm:inline font-medium">🎉 Launch Special:</span>
            <span className="font-medium sm:font-normal">Try all Premium features free for 7 days</span>
            <span className="hidden md:inline text-coral-200">— No credit card required</span>
          </p>
          <Link
            href="#pricing"
            className="flex-none rounded-full bg-white/20 px-3.5 py-1 text-sm font-semibold hover:bg-white/30 transition-colors"
          >
            Get Started <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-white/10 rounded-full transition-colors"
      >
        <span className="sr-only">Dismiss</span>
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
