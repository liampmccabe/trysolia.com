import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Press Kit - ${APP_NAME}`,
  description: `Press kit and brand assets for ${APP_NAME}. Download logos, screenshots, and app information.`,
};

const pressInfo = {
  tagline: "Your AI-Powered Fitness Companion",
  description:
    "Solia is a comprehensive health and fitness tracking app that combines nutrition tracking, workout logging, and personalized AI coaching. Snap a photo of any meal for instant nutrition analysis, track workouts with Apple Watch, and get personalized insights to reach your goals.",
  features: [
    "AI-powered food analysis from photos",
    "Comprehensive macro and micronutrient tracking",
    "9 workout types with Apple Watch companion",
    "Voice coaching and automatic split detection",
    "AI recipe generation based on your goals",
    "15 customizable fitness goals",
    "Full Apple Health integration",
  ],
  stats: [
    { label: "Workout Types", value: "9" },
    { label: "Fitness Goals", value: "15" },
    { label: "Platforms", value: "iPhone + Apple Watch" },
  ],
};

export default function PressPage() {
  return (
    <div className="min-h-screen bg-light-50 pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center rounded-full bg-coral-500/10 px-4 py-1.5 text-sm font-medium text-coral-400 ring-1 ring-coral-500/20 mb-4">
            Press Kit
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl">
            {APP_NAME} Press Resources
          </h1>
          <p className="mt-4 text-lg text-light-600">
            Everything you need to write about {APP_NAME}.
          </p>
        </div>

        {/* Quick Facts */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-light-900 mb-6">
            Quick Facts
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {pressInfo.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-light-100 p-6 text-center ring-1 ring-light-300"
              >
                <div className="text-3xl font-semibold text-coral-500">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-light-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Description */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-light-900 mb-4">
            About {APP_NAME}
          </h2>
          <div className="rounded-2xl bg-light-100 p-6 ring-1 ring-light-300">
            <p className="text-lg font-medium text-light-900 mb-2">
              {pressInfo.tagline}
            </p>
            <p className="text-light-600 leading-relaxed">
              {pressInfo.description}
            </p>
          </div>
        </section>

        {/* Key Features */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-light-900 mb-4">
            Key Features
          </h2>
          <div className="rounded-2xl bg-light-100 p-6 ring-1 ring-light-300">
            <ul className="space-y-3">
              {pressInfo.features.map((feature, i) => (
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
        </section>

        {/* Brand Assets */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-light-900 mb-4">
            Brand Assets
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "App Icon",
                description: "PNG format, multiple sizes",
                icon: "🎨",
              },
              {
                title: "Screenshots",
                description: "iPhone and Apple Watch",
                icon: "📱",
              },
              {
                title: "Logo",
                description: "Light and dark versions",
                icon: "✨",
              },
              {
                title: "Full Press Kit",
                description: "ZIP with all assets",
                icon: "📦",
              },
            ].map((asset) => (
              <div
                key={asset.title}
                className="flex items-center gap-4 rounded-2xl bg-light-100 p-4 ring-1 ring-light-300"
              >
                <span className="text-2xl">{asset.icon}</span>
                <div className="flex-1">
                  <h3 className="font-medium text-light-900">{asset.title}</h3>
                  <p className="text-sm text-light-600">{asset.description}</p>
                </div>
                <span className="text-xs text-light-500 bg-light-200 px-2 py-1 rounded">
                  Coming soon
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-light-500">
            Assets will be available for download before launch. Check back
            soon.
          </p>
        </section>

        {/* Contact */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-light-900 mb-4">Contact</h2>
          <div className="rounded-2xl bg-light-100 p-6 ring-1 ring-light-300">
            <p className="text-light-600">
              For press inquiries, please email{" "}
              <a
                href="mailto:press@trysolia.com"
                className="text-coral-500 hover:text-coral-400"
              >
                press@trysolia.com
              </a>
            </p>
          </div>
        </section>

        {/* One-liners for Copy/Paste */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-light-900 mb-4">
            Copy-Paste Descriptions
          </h2>
          <div className="space-y-4">
            {[
              {
                label: "One-liner",
                text: "AI-powered fitness and nutrition tracking for iPhone and Apple Watch.",
              },
              {
                label: "Short description",
                text: "Track nutrition, workouts, and health with AI-powered insights. Snap a photo of your meal for instant analysis.",
              },
              {
                label: "Tweet-sized",
                text: "Finally, a fitness app that gets it. AI food scanning, smart coaching, Apple Watch workouts. Free to try. 🏃‍♂️🍎",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-light-100 p-4 ring-1 ring-light-300"
              >
                <div className="text-xs text-light-500 uppercase tracking-wide mb-2">
                  {item.label}
                </div>
                <p className="text-light-700">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Back Link */}
        <div className="text-center">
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
