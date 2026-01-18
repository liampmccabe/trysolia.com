"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { APP_STORE_URL } from "@/lib/constants";

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-light-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl md:text-5xl text-balance">
            Simple pricing
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-light-600 text-pretty">
            Start free, upgrade when you&apos;re ready for AI features.
          </p>
        </AnimatedSection>

        {/* Billing Toggle */}
        <AnimatedSection delay={0.1} className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-4 rounded-full corner-superellipse/2 bg-light-200 p-1">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 rounded-full corner-superellipse/2 text-sm font-medium transition-all ${
                !isYearly
                  ? "bg-light-50 text-light-900 shadow"
                  : "text-light-600 hover:text-light-900"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 rounded-full corner-superellipse/2 text-sm font-medium transition-all ${
                isYearly
                  ? "bg-light-50 text-light-900 shadow"
                  : "text-light-600 hover:text-light-900"
              }`}
            >
              Yearly
              <span className="ml-2 text-xs text-coral-500">Save 33%</span>
            </button>
          </div>
        </AnimatedSection>

        {/* Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 max-w-4xl mx-auto">
          {/* Free Tier */}
          <AnimatedSection delay={0.2}>
            <div className="relative h-full rounded-3xl corner-superellipse/2 bg-light-50 p-8 ring-1 ring-light-200">
              <h3 className="text-lg font-semibold text-light-900">Free</h3>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight text-light-900">
                  $0
                </span>
                <span className="text-light-600">forever</span>
              </p>
              <p className="mt-4 text-light-600">
                Everything you need to track fitness, nutrition, and health.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  "All workout tracking features",
                  "Barcode food scanning",
                  "Health dashboard & trends",
                  "Apple Watch companion",
                  "Ghost Racing & fatigue detection",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg
                      className="h-5 w-5 shrink-0 text-light-500"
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

              <div className="mt-8">
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => window.open(APP_STORE_URL, "_blank")}
                >
                  Download Free
                </Button>
              </div>
            </div>
          </AnimatedSection>

          {/* Premium Tier */}
          <AnimatedSection delay={0.3}>
            <div className="relative h-full rounded-3xl corner-superellipse/2 bg-gradient-to-br from-coral-500/10 to-coral-600/5 p-8 ring-2 ring-coral-500">
              {/* Popular Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center rounded-full corner-superellipse/2 bg-coral-500 px-4 py-1 text-sm font-medium text-white">
                  7-day free trial
                </span>
              </div>

              <h3 className="text-lg font-semibold text-light-900">Premium</h3>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight text-light-900">
                  {isYearly ? "$79.99" : "$9.99"}
                </span>
                <span className="text-light-600">/ {isYearly ? "year" : "month"}</span>
              </p>
              <p className="mt-4 text-light-600">
                Unlock AI-powered coaching and meal planning.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  "Everything in Free",
                  "AI food photo analysis",
                  "AI coach with memory",
                  "AI meal planning",
                  "Daily insights & weekly summaries",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <svg
                      className="h-5 w-5 shrink-0 text-coral-500"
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

              <div className="mt-8">
                <Button
                  className="w-full"
                  onClick={() => window.open(APP_STORE_URL, "_blank")}
                >
                  Start Free Trial
                </Button>
                <p className="mt-3 text-center text-xs text-light-500">
                  Cancel anytime. No commitment.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
