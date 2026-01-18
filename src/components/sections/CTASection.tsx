"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { AppStoreBadge } from "@/components/ui/AppStoreBadge";
import { EmailCapture } from "@/components/ui/EmailCapture";
import { FITNESS_GOALS } from "@/lib/constants";

export function CTASection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-light-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Goals Showcase */}
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl text-balance">
            15 goals. One app.
          </h2>
          <p className="mt-4 text-lg text-light-600 text-pretty">
            Whatever your fitness journey looks like, we&apos;ve got you covered.
          </p>
        </AnimatedSection>

        {/* Goals Grid */}
        <AnimatedSection delay={0.1} className="mt-12">
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {FITNESS_GOALS.map((goal) => (
              <span
                key={goal}
                className="inline-flex items-center rounded-full bg-light-200 px-4 py-2 text-sm font-medium text-light-700 ring-1 ring-light-300 hover:bg-light-300 transition-colors cursor-default"
              >
                {goal}
              </span>
            ))}
          </div>
        </AnimatedSection>

        {/* Final CTA */}
        <AnimatedSection delay={0.2} className="mt-24">
          <div className="relative rounded-3xl bg-gradient-to-br from-coral-500/20 via-light-100 to-light-100 p-12 sm:p-16 text-center ring-1 ring-coral-500/20">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-coral-500/20 blur-[80px]" />

            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl md:text-5xl text-balance">
                Start your fitness journey today
              </h2>
              <p className="mt-6 max-w-2xl mx-auto text-lg text-light-600 text-pretty">
                Join thousands of users who are transforming their health with
                AI-powered insights. Download free and upgrade whenever
                you&apos;re ready.
              </p>

              <div className="mt-10 flex flex-col items-center gap-6">
                <AppStoreBadge className="scale-110" />
                <p className="text-sm text-light-500">
                  Available on iPhone and Apple Watch
                </p>
              </div>

              {/* Android Waitlist */}
              <div className="mt-10 pt-10 border-t border-light-300/30">
                <p className="text-sm text-light-600 mb-4">
                  On Android?{" "}
                  <Link href="/waitlist" className="text-coral-500 hover:text-coral-400">
                    Join the waitlist
                  </Link>{" "}
                  to get notified when we launch.
                </p>
                <EmailCapture
                  placeholder="your@email.com"
                  buttonText="Join Waitlist"
                  successMessage="You're on the Android waitlist!"
                />
              </div>

              {/* Trust indicators */}
              <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-light-600">
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-coral-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                    />
                  </svg>
                  <span>Privacy first</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-coral-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"
                    />
                  </svg>
                  <span>iCloud sync</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-coral-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                  <span>Apple Health</span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
