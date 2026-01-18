"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

const personas = [
  {
    id: "runners",
    title: "Runners & Athletes",
    description: "Track runs with GPS, race your ghost, get voice coaching, and monitor recovery.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
      />
    ),
    features: ["Ghost Racing", "GPS Tracking", "Voice Coaching", "Split Detection"],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    textColor: "text-blue-500",
  },
  {
    id: "nutrition",
    title: "Nutrition Trackers",
    description: "Snap photos for instant analysis, scan barcodes, and get AI meal plans from your groceries.",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.125-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265zm-3 0a.375.375 0 11-.53 0L9 2.845l.265.265zm6 0a.375.375 0 11-.53 0L15 2.845l.265.265z"
        />
      </>
    ),
    features: ["AI Food Scanning", "Barcode Scanner", "AI Meal Plans", "Macro Tracking"],
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    textColor: "text-green-500",
  },
  {
    id: "weight-loss",
    title: "Weight Loss Goals",
    description: "Get personalized calorie targets, track progress, and receive AI coaching that adapts to you.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
      />
    ),
    features: ["Personalized Targets", "Progress Tracking", "AI Coaching", "Trend Analysis"],
    color: "from-coral-500 to-pink-500",
    bgColor: "bg-coral-500/10",
    textColor: "text-coral-500",
  },
  {
    id: "health",
    title: "Health Enthusiasts",
    description: "Monitor sleep, track cycles, log supplements, and get a complete picture of your wellbeing.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    ),
    features: ["Sleep Tracking", "Cycle Tracking", "Supplement Logs", "Health Dashboard"],
    color: "from-purple-500 to-violet-500",
    bgColor: "bg-purple-500/10",
    textColor: "text-purple-500",
  },
];

export function PersonaSection() {
  return (
    <section className="py-24 sm:py-32 bg-light-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl text-balance">
            Built for every fitness journey
          </h2>
          <p className="mt-4 text-lg text-light-600 max-w-2xl mx-auto text-pretty">
            Whether you&apos;re training for a marathon or just starting your health journey, Solia adapts to your goals.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {personas.map((persona, index) => (
            <AnimatedSection
              key={persona.id}
              delay={index * 0.1}
              className="group relative overflow-hidden rounded-3xl corner-superellipse/2 bg-light-50 p-8 ring-1 ring-light-200 hover:ring-light-300 transition-all duration-300"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${persona.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              <div className="relative">
                {/* Icon */}
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl corner-superellipse/2 ${persona.bgColor} ${persona.textColor}`}>
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    {persona.icon}
                  </svg>
                </div>

                {/* Content */}
                <h3 className="mt-6 text-xl font-semibold text-light-900">
                  {persona.title}
                </h3>
                <p className="mt-2 text-light-600">
                  {persona.description}
                </p>

                {/* Feature Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {persona.features.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center rounded-full corner-superellipse/2 bg-light-200 px-3 py-1 text-xs font-medium text-light-700"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
