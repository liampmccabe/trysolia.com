import type { Metadata } from "next";
import { PricingSection } from "@/components/sections/PricingSection";

export const metadata: Metadata = {
  title: "Pricing - Solia",
  description:
    "Simple pricing for Solia. Start free with all core features, upgrade to Premium for AI-powered coaching and meal planning.",
};

export default function PricingPage() {
  return (
    <div className="pt-16">
      <PricingSection />
    </div>
  );
}
