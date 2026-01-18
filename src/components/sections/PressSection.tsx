"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

// Placeholder logos - these would be replaced with actual press logos when available
const pressLogos = [
  { name: "TechCrunch", placeholder: true },
  { name: "The Verge", placeholder: true },
  { name: "Wired", placeholder: true },
  { name: "Forbes", placeholder: true },
  { name: "Product Hunt", placeholder: true },
];

export function PressSection() {
  return (
    <section className="py-12 sm:py-16 bg-light-100 border-y border-light-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <p className="text-sm font-medium text-light-500 uppercase tracking-wider mb-8">
            As featured in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {pressLogos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center"
              >
                {/* Placeholder text logos - replace with actual SVG logos */}
                <span className="text-xl font-semibold text-light-400 hover:text-light-600 transition-colors">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
