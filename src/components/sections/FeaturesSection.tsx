"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const featureCategories = [
  {
    id: "fitness",
    label: "Fitness",
    title: "Train smarter, not harder.",
    description:
      "Advanced workout tracking with real-time insights that help you push your limits while avoiding injury.",
    bgColor: "bg-blue-500",
    features: [
      {
        title: "Interval Workouts",
        description:
          "Pre-built sessions with audio and haptic cues to guide every segment. From HIIT to tempo runs, we've got you covered.",
        image: "/images/features/intervals.png",
      },
      {
        title: "Training Load",
        description:
          "Track acute vs chronic load to avoid overtraining. Understand when to push hard and when to recover.",
        image: "/images/features/training-load.png",
      },
      {
        title: "Race Predictions",
        description:
          "Accurate 5K to marathon predictions based on your recent performance and training history.",
        image: "/images/features/race-predictions.png",
      },
      {
        title: "Optimal Run Window",
        description:
          "AI analyzes weather, air quality, UV index, and your schedule to find your perfect running time each day.",
        image: "/images/features/optimal-run.png",
      },
      {
        title: "Fatigue Detection",
        description:
          "Real-time alerts when your running form starts to degrade. Get notified before injury happens so you can adjust your pace.",
        image: "/images/features/fatigue-detection.png",
      },
      {
        title: "Ghost Racing",
        description:
          "Race against your past self in real-time. See live time differentials on your Apple Watch and push to beat your personal records.",
        image: "/images/features/ghost-racing.png",
      },
    ],
  },
  {
    id: "nutrition",
    label: "Nutrition",
    title: "Effortless food tracking.",
    description:
      "AI-powered nutrition logging that makes calorie counting feel effortless. Snap, scan, or describe — we handle the rest.",
    bgColor: "bg-green-500",
    features: [
      {
        title: "Barcode Scanner",
        description:
          "Instantly log packaged foods from a database of millions of products. One scan and you're done.",
        image: "/images/features/barcode.png",
      },
      {
        title: "Macro Tracking",
        description:
          "Track protein, carbs, fats, and 20+ micronutrients with personalized daily targets based on your goals.",
        image: "/images/features/macros.png",
      },
      {
        title: "AI Food Analysis",
        description:
          "Snap a photo of your meal and get instant, accurate nutrition breakdown. Our AI recognizes thousands of foods and portions.",
        image: "/images/features/ai-food.png",
        isPremium: true,
      },
      {
        title: "AI Meal Planning",
        description:
          "Generate weekly meal plans tailored to your goals, preferences, and dietary restrictions. Automatically adjusts to your progress.",
        image: "/images/features/meal-planning.png",
        isPremium: true,
      },
      {
        title: "AI Recipe Generation",
        description:
          "Describe what you're craving or photograph ingredients for custom recipes with full nutrition info.",
        image: "/images/features/recipes.png",
        isPremium: true,
      },
      {
        title: "Grocery to Meal Plan",
        description:
          "Photograph your groceries and AI builds a complete meal plan from what you have. Reduce food waste and save money.",
        image: "/images/features/grocery-scan.png",
        isPremium: true,
      },
    ],
  },
  {
    id: "health",
    label: "Health",
    title: "Your complete health picture.",
    description:
      "Track every aspect of your wellbeing in one place. From sleep to cycles, supplements to blood pressure.",
    bgColor: "bg-purple-500",
    features: [
      {
        title: "Body Composition",
        description:
          "Track weight, body fat, and lean mass over time. Understand if you're losing fat or muscle with trend analysis.",
        image: "/images/features/body-comp.png",
      },
      {
        title: "Daily Readiness Score",
        description:
          "Know when to push hard and when to recover. Based on HRV, sleep quality, recent training, and recovery metrics.",
        image: "/images/features/readiness.png",
      },
      {
        title: "Hydration Tracking",
        description:
          "Log water, coffee, and sports drinks with smart reminders throughout the day. Stay optimally hydrated.",
        image: "/images/features/hydration.png",
      },
      {
        title: "Cycle Tracking",
        description:
          "Track your cycle with phase predictions, flow logging, and symptom tracking. Understand how your cycle affects performance.",
        image: "/images/features/cycle.png",
      },
      {
        title: "Supplement Tracking",
        description:
          "Manage your supplement stack and log daily intake. Set reminders and track which supplements you've taken.",
        image: "/images/features/supplements.png",
      },
      {
        title: "Blood Pressure",
        description:
          "Track readings with automatic AHA guideline categorization. Visualize trends and share reports with your doctor.",
        image: "/images/features/blood-pressure.png",
      },
    ],
  },
];

function FeatureSlider({
  category,
}: {
  category: (typeof featureCategories)[0];
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Scrollable container */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory overflow-visible"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            marginRight: "-100vw",
            paddingRight: "100vw",
          }}
        >
          {category.features.map((feature, index) => (
            <div
              key={feature.title}
              className="flex-shrink-0 w-[340px] sm:w-[400px] snap-start"
            >
            {/* Image area */}
            <div className="relative aspect-[4/3] rounded-3xl corner-superellipse/2 bg-light-200 overflow-hidden mb-5">
              {/* Placeholder - replace with actual images */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className={`w-20 h-20 rounded-2xl ${category.bgColor}/20 flex items-center justify-center`}
                >
                  <div className={`w-10 h-10 rounded-xl ${category.bgColor}/40`} />
                </div>
              </div>
              {/* Premium badge */}
              {feature.isPremium && (
                <span className="absolute top-3 right-3 inline-flex items-center rounded-full bg-light-900/80 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-white">
                  Premium
                </span>
              )}
            </div>
            {/* Text content */}
            <h4 className="font-semibold text-light-900 text-lg">
              {feature.title}
            </h4>
            <p className="mt-2 text-base text-light-600 leading-relaxed text-pretty">
              {feature.description}
            </p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={() => scroll("left")}
          className="w-10 h-10 rounded-full corner-superellipse/2 bg-light-200 hover:bg-light-300 flex items-center justify-center transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 text-light-600" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="w-10 h-10 rounded-full corner-superellipse/2 bg-light-200 hover:bg-light-300 flex items-center justify-center transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 text-light-600" />
        </button>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-light-100">
      <div className="space-y-32">
        {featureCategories.map((category, categoryIndex) => (
          <AnimatedSection key={category.id} delay={categoryIndex * 0.1}>
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              {/* Left-aligned header */}
              <div className="max-w-2xl mb-12">
                <p className="text-sm font-semibold text-light-500 uppercase tracking-wide">
                  {category.label}
                </p>
                <h3 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl text-balance">
                  {category.title}
                </h3>
                <p className="mt-4 text-lg text-light-600 text-pretty">
                  {category.description}
                </p>
              </div>
            </div>

            {/* Full-width slider area - no max-width constraint */}
            <div>
              <FeatureSlider category={category} />
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
