import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Privacy Policy - ${APP_NAME}`,
  description: `Privacy Policy for ${APP_NAME}. Learn how we collect, use, and protect your personal information.`,
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-light-50 pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-8">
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

        <article className="prose prose-invert prose-coral max-w-none">
          <h1 className="text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-light-600 mt-2">Last updated: January 2025</p>

          <div className="mt-12 space-y-8 text-light-700">
            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Introduction
              </h2>
              <p>
                {APP_NAME} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your
                privacy. This Privacy Policy explains how we collect, use, and
                safeguard your information when you use our mobile application.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Information We Collect
              </h2>
              <p className="mb-4">We collect information that you provide directly to us:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Profile Information:</strong> Name, date of birth,
                  height, weight, and fitness goals
                </li>
                <li>
                  <strong>Health Data:</strong> Nutrition logs, workout data,
                  weight entries, and health metrics
                </li>
                <li>
                  <strong>Apple Health Data:</strong> With your permission, we
                  sync data from Apple Health including workouts, weight, and
                  activity data
                </li>
                <li>
                  <strong>Photos:</strong> If you use AI food analysis, photos
                  of meals are processed to analyze nutritional content
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                How We Use Your Information
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>To provide and personalize our fitness tracking services</li>
                <li>To generate AI-powered insights and recommendations</li>
                <li>To sync your data across your devices via iCloud</li>
                <li>To improve our app and develop new features</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Data Storage and Security
              </h2>
              <p className="mb-4">
                Your data is stored securely using Apple&apos;s infrastructure:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Local Storage:</strong> Your data is stored locally on
                  your device using encrypted storage
                </li>
                <li>
                  <strong>iCloud Sync:</strong> If enabled, data syncs via
                  Apple&apos;s CloudKit, protected by your Apple ID
                </li>
                <li>
                  <strong>No Third-Party Servers:</strong> We do not store your
                  health data on our own servers
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Third-Party Services
              </h2>
              <p className="mb-4">We use the following third-party services:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>OpenAI:</strong> For AI-powered features including
                  food analysis, recipe generation, and coaching insights. When
                  using these features, relevant data is sent to OpenAI for
                  processing.
                </li>
                <li>
                  <strong>Apple Services:</strong> HealthKit, CloudKit, and
                  StoreKit for health data integration, cloud sync, and
                  subscriptions.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Your Rights
              </h2>
              <p className="mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access your personal data</li>
                <li>Delete your data at any time through the app settings</li>
                <li>Opt out of AI features</li>
                <li>Disable Apple Health integration</li>
                <li>Export your data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Data Retention
              </h2>
              <p>
                Your data is retained on your device and iCloud account until
                you choose to delete it. If you delete the app, local data is
                removed. iCloud data can be managed through your iCloud
                settings.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Children&apos;s Privacy
              </h2>
              <p>
                Our app is not intended for children under 13. We do not
                knowingly collect personal information from children under 13.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will
                notify you of any changes by posting the new Privacy Policy in
                the app.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Contact Us
              </h2>
              <p>
                If you have any questions about this Privacy Policy, please
                contact us through the app&apos;s support feature or email us at
                support@trysolia.com.
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
