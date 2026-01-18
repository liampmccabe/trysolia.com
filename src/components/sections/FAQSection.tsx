"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const faqs = [
  {
    question: "Is my data private and secure?",
    answer:
      "Absolutely. Your data is stored locally on your device and synced via your personal iCloud account. We don't have access to your health data. AI features process data securely and don't store your personal information.",
  },
  {
    question: "Can I use the app without a subscription?",
    answer:
      "Yes! The free version includes full food and workout tracking, Apple Health integration, weight logging, and progress charts. Premium unlocks AI-powered features like photo food analysis, smart coaching, and recipe generation.",
  },
  {
    question: "How do I cancel my subscription?",
    answer:
      "You can cancel anytime through your iPhone's Settings > Your Name > Subscriptions. You'll keep access until the end of your billing period. No questions asked.",
  },
  {
    question: "Does the Apple Watch app work independently?",
    answer:
      "Yes! You can start, track, and complete workouts entirely on your Apple Watch without your iPhone nearby. Workouts sync automatically when your devices reconnect.",
  },
  {
    question: "How accurate is the AI food analysis?",
    answer:
      "Our AI is powered by advanced image recognition and provides accurate estimates for most common foods. For precise tracking, you can always adjust the values manually. It works best with clearly visible, single-dish meals.",
  },
  {
    question: "Is there an Android version?",
    answer:
      "Currently, Solia is only available on iOS and Apple Watch. We're focused on delivering the best possible experience on Apple devices. Sign up for our newsletter to be notified about future platform expansions.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-light-300/50">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="text-base font-medium text-light-900 pr-4">
          {question}
        </span>
        <span className="flex-shrink-0">
          <svg
            className={`h-5 w-5 text-light-500 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-light-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-32 bg-light-50">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-light-600">
            Everything you need to know about Solia.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="divide-y divide-light-300/50 border-t border-light-300/50">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
