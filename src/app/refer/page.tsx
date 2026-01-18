import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, APP_STORE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Refer a Friend - ${APP_NAME}`,
  description: `Share ${APP_NAME} with friends and earn rewards. Give a friend premium access, get premium access yourself.`,
};

export default function ReferPage() {
  return (
    <div className="min-h-screen bg-light-50 pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-coral-500/10 mb-6">
            <svg
              className="h-8 w-8 text-coral-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
              />
            </svg>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl">
            Share the love, earn rewards
          </h1>
          <p className="mt-4 text-lg text-light-600 max-w-xl mx-auto">
            Love {APP_NAME}? Share it with friends and you&apos;ll both get a free
            month of Premium when they subscribe.
          </p>
        </div>

        {/* How it Works */}
        <div className="mt-16">
          <h2 className="text-xl font-semibold text-light-900 text-center mb-8">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Get your link",
                description:
                  "Open the app, go to Settings, and tap 'Refer a Friend' to get your unique referral link.",
              },
              {
                step: "2",
                title: "Share with friends",
                description:
                  "Send your link to friends via text, email, or social media. They'll get the app with your code.",
              },
              {
                step: "3",
                title: "Both get rewarded",
                description:
                  "When your friend subscribes to Premium, you both get a free month. It's that simple.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-coral-500 text-white text-xl font-semibold mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-light-900">{item.title}</h3>
                <p className="mt-2 text-sm text-light-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-light-100 p-8 text-center ring-1 ring-light-300">
          <h2 className="text-xl font-semibold text-light-900">
            Ready to start referring?
          </h2>
          <p className="mt-2 text-light-600">
            Open the app to get your unique referral link.
          </p>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-coral-500 px-6 py-3 font-medium text-white hover:bg-coral-600 active:scale-[0.98] transition-all"
          >
            Open {APP_NAME}
          </a>
        </div>

        {/* Terms */}
        <div className="mt-12 text-center">
          <p className="text-xs text-light-500">
            Referral rewards are provided as App Store promotional codes. Limited
            to one reward per referred user. We reserve the right to modify or
            cancel this program at any time.
          </p>
        </div>

        {/* Back Link */}
        <div className="mt-8 text-center">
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
