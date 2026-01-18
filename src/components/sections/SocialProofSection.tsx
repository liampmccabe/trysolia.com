"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Finally an app that doesn't make calorie tracking feel like a chore. The AI food scanning is scarily accurate.",
    author: "Sarah M.",
    role: "Lost 12kg in 4 months",
    avatar: "/images/avatars/avatar-1.jpg",
  },
  {
    quote: "The Apple Watch app is a game changer. I can track my runs without bringing my phone. Voice coaching keeps me motivated.",
    author: "James T.",
    role: "Marathon runner",
    avatar: "/images/avatars/avatar-2.jpg",
  },
  {
    quote: "I've tried every fitness app out there. This is the first one that actually understands my goals and adapts to me.",
    author: "Emma L.",
    role: "Building muscle",
    avatar: "/images/avatars/avatar-3.jpg",
  },
  {
    quote: "Ghost Racing is addictive! Racing against my past self pushes me to beat my records every time.",
    author: "Michael R.",
    role: "5K runner",
    avatar: "/images/avatars/avatar-4.jpg",
  },
  {
    quote: "The AI meal planning based on what's in my fridge is genius. Saves me so much time and reduces food waste.",
    author: "Lisa K.",
    role: "Busy parent",
    avatar: "/images/avatars/avatar-5.jpg",
  },
  {
    quote: "Best fitness investment I've made. The insights are genuinely helpful, not generic advice.",
    author: "David P.",
    role: "Gained 8kg muscle",
    avatar: "/images/avatars/avatar-6.jpg",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-5 w-5 text-coral-500 fill-coral-500" />
      ))}
    </div>
  );
}

// Duplicate for infinite scroll effect
const allTestimonials = [...testimonials, ...testimonials];

export function SocialProofSection() {
  return (
    <section className="py-16 sm:py-20 bg-light-50 overflow-hidden">
      {/* Scrolling Testimonials Marquee */}
      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-light-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-light-50 to-transparent z-10 pointer-events-none" />

        {/* Marquee container */}
        <div className="flex animate-marquee hover:pause-animation">
          {allTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[350px] mx-3"
            >
              <div className="relative rounded-2xl corner-superellipse/2 bg-light-100 p-6 h-full flex flex-col">
                <div>
                  <StarRating />
                  <p className="text-light-700 leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-auto pt-6 flex items-center gap-3">
                  <div className="relative h-10 w-10 rounded-full corner-superellipse/2 overflow-hidden bg-light-200 flex-shrink-0">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-light-900">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-light-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
