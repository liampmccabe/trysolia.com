"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

const steps = [
  {
    number: "1",
    title: "Download & Set Your Goals",
    description: "Choose from 15 customizable goals. Weight loss, muscle gain, marathon training — Solia adapts to you.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
      />
    ),
  },
  {
    number: "2",
    title: "Track Effortlessly",
    description: "Snap a photo of your meal, log workouts from your Watch, or use voice commands. AI handles the details.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
      />
    ),
  },
  {
    number: "3",
    title: "Get Personalized Insights",
    description: "AI analyzes your patterns and gives you actionable recommendations. Every insight is tailored to your journey.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
      />
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 sm:py-32 bg-light-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center rounded-full bg-coral-500/10 px-4 py-1.5 text-sm font-medium text-coral-500 ring-1 ring-coral-500/20 mb-4">
            Simple to Start
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl">
            How Solia works
          </h2>
          <p className="mt-4 text-lg text-light-600 max-w-2xl mx-auto">
            Get started in minutes. No complicated setup, no learning curve.
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-coral-500/50 via-coral-500/20 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <AnimatedSection
                key={step.number}
                delay={index * 0.15}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Number badge */}
                  <div className="relative mb-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-coral-500 to-coral-600 text-white shadow-lg shadow-coral-500/25">
                      <span className="text-2xl font-bold">{step.number}</span>
                    </div>
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-coral-500/20 blur-xl -z-10" />
                  </div>

                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-100 text-light-600 mb-4">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      {step.icon}
                    </svg>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-light-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-light-600 leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
