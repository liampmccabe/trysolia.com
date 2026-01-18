import type { Metadata } from "next";
import Link from "next/link";
import { EmailCapture } from "@/components/ui/EmailCapture";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Android Waitlist - ${APP_NAME}`,
  description: `Join the waitlist to get notified when ${APP_NAME} launches on Android.`,
};

export default function WaitlistPage() {
  return (
    <div className="min-h-screen bg-light-50 pt-24 pb-16">
      <div className="mx-auto max-w-xl px-6 lg:px-8">
        <div className="text-center">
          {/* Android Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/10 mb-6">
            <svg
              className="h-8 w-8 text-green-500"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M17.523 2.242a.75.75 0 010 1.06l-1.678 1.679a7.448 7.448 0 012.903 5.019h2.502a.75.75 0 010 1.5h-2.5v3h2.5a.75.75 0 010 1.5h-2.502a7.448 7.448 0 01-2.903 5.019l1.678 1.679a.75.75 0 11-1.06 1.06l-1.88-1.879A7.448 7.448 0 0112 22.25a7.448 7.448 0 01-2.583-.371l-1.88 1.879a.75.75 0 11-1.06-1.06l1.678-1.679a7.448 7.448 0 01-2.903-5.019H2.75a.75.75 0 010-1.5h2.5v-3h-2.5a.75.75 0 010-1.5h2.502a7.448 7.448 0 012.903-5.019L6.477 3.302a.75.75 0 011.06-1.06l1.88 1.879A7.448 7.448 0 0112 3.75c.928 0 1.817.17 2.638.479l1.824-1.927a.75.75 0 011.06-.06zM12 5.25a5.945 5.945 0 00-5.945 5.945v3.61A5.945 5.945 0 0012 20.75a5.945 5.945 0 005.945-5.945v-3.61A5.945 5.945 0 0012 5.25zm-2.25 6a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.5 0a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" />
            </svg>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl">
            Android Coming Soon
          </h1>
          <p className="mt-4 text-lg text-light-600">
            We&apos;re working hard to bring {APP_NAME} to Android. Join the waitlist
            to be the first to know when we launch.
          </p>
        </div>

        {/* Email Capture */}
        <div className="mt-10">
          <EmailCapture
            variant="standalone"
            placeholder="Enter your email address"
            buttonText="Join the Waitlist"
            successMessage="Awesome! We'll email you when Android is ready."
          />
        </div>

        {/* Features Preview */}
        <div className="mt-12 pt-12 border-t border-light-300/30">
          <h2 className="text-lg font-semibold text-light-900 text-center mb-6">
            What you&apos;ll get on Android
          </h2>
          <ul className="space-y-3">
            {[
              "AI-powered food analysis with your camera",
              "Comprehensive nutrition and workout tracking",
              "Smart coaching and personalized insights",
              "Recipe generation based on your goals",
              "Full health dashboard with trends",
            ].map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-coral-500 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-light-700">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Back Link */}
        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-light-600 hover:text-light-900 transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
