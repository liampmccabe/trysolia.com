"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import {
  Ghost,
  AlertTriangle,
  Clock,
  Map,
  Flag,
  Heart,
  Volume2,
  LayoutGrid,
} from "lucide-react";
import { LucideIcon } from "lucide-react";

const watchFeatures: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Live Metrics",
    description: "Real-time heart rate, calories, distance, pace, and split times",
    icon: Heart,
  },
  {
    title: "9 Workout Types",
    description: "Running, HIIT, Cycling, Weights, Walking, Swimming, Yoga, and more",
    icon: LayoutGrid,
  },
  {
    title: "Distance-First Display",
    description: "Large, prominent distance counter - the metric runners care about most",
    icon: Map,
  },
  {
    title: "Interval Guidance",
    description: "Pre-built intervals with audio/haptic cues for work and rest periods",
    icon: Clock,
  },
  {
    title: "Pre-Run Goal Setting",
    description: "Set distance, time, or calorie goals before you start running",
    icon: Flag,
  },
  {
    title: "Voice Coach",
    description: "Audio announcements for splits, pace, intervals, and workout summaries",
    icon: Volume2,
  },
  {
    title: "Fatigue Alerts",
    description: "Haptic and audio alerts when your form degrades - before injury happens",
    icon: AlertTriangle,
  },
  {
    title: "Ghost Race Overlay",
    description: "See your time differential vs your PR, last run, or average in real-time",
    icon: Ghost,
  },
];

export function AppleWatchSection() {
  return (
    <section className="py-24 sm:py-32 bg-light-100 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <AnimatedSection className="order-2 lg:order-1">
            <p className="text-sm font-medium text-coral-500 mb-6">
              Apple Watch App
            </p>

            <h2 className="font-heading text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl md:text-5xl text-balance">
              A complete workout companion on your wrist
            </h2>

            <p className="mt-6 text-lg text-light-600 leading-relaxed text-pretty">
              Start, track, and complete workouts entirely from your Apple Watch.
              Get real-time metrics, voice coaching, and detailed summaries without
              ever reaching for your phone.
            </p>

            {/* Watch Features */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {watchFeatures.map((feature, index) => (
                <div key={index} className="flex flex-col">
                  <feature.icon className="h-6 w-6 text-coral-500 mb-4" strokeWidth={1.5} />
                  <h3 className="font-semibold text-light-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-light-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Apple Watch Image */}
          <AnimatedSection delay={0.2} className="order-1 lg:order-2">
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-[300px] sm:w-[400px] aspect-square">
                <Image
                  src="/images/apple-watch.png"
                  alt="Wrist wearing Apple Watch with Solia workout app"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
