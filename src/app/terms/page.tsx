import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Terms of Service - ${APP_NAME}`,
  description: `Terms of Service for ${APP_NAME}. Read our terms and conditions for using the app.`,
};

export default function TermsOfService() {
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
            Terms of Service
          </h1>
          <p className="text-light-600 mt-2">Last updated: January 2025</p>

          <div className="mt-12 space-y-8 text-light-700">
            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Acceptance of Terms
              </h2>
              <p>
                By downloading, installing, or using {APP_NAME} (&quot;the App&quot;), you
                agree to be bound by these Terms of Service. If you do not agree
                to these terms, do not use the App.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Description of Service
              </h2>
              <p>
                {APP_NAME} is a fitness and nutrition tracking application that
                helps users monitor their health goals, track meals and
                workouts, and receive AI-powered insights. The App is available
                on iOS devices.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Account Terms
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>You must be at least 13 years old to use the App</li>
                <li>
                  You are responsible for maintaining the security of your
                  device and Apple ID
                </li>
                <li>
                  You are responsible for all activities that occur under your
                  account
                </li>
                <li>
                  You must provide accurate and complete information when
                  setting up your profile
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Subscription Terms
              </h2>
              <p className="mb-4">Premium features are available through subscription:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Subscriptions are billed monthly or annually through the Apple
                  App Store
                </li>
                <li>
                  Free trials automatically convert to paid subscriptions unless
                  cancelled
                </li>
                <li>
                  Subscriptions auto-renew unless cancelled at least 24 hours
                  before the end of the current period
                </li>
                <li>
                  You can manage and cancel subscriptions through your App Store
                  account settings
                </li>
                <li>
                  Refunds are handled according to Apple&apos;s refund policy
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Acceptable Use
              </h2>
              <p className="mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the App for any illegal purpose</li>
                <li>Attempt to reverse engineer or hack the App</li>
                <li>Share your subscription with others</li>
                <li>Use the App to collect data about other users</li>
                <li>Interfere with the proper working of the App</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Health Disclaimer
              </h2>
              <p className="mb-4">
                <strong>Important:</strong> {APP_NAME} is not a medical device
                and is not intended to diagnose, treat, cure, or prevent any
                disease or health condition.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  The App provides general fitness and nutrition information
                  only
                </li>
                <li>
                  AI-generated insights are suggestions, not medical advice
                </li>
                <li>
                  Consult a healthcare professional before starting any diet or
                  exercise program
                </li>
                <li>
                  If you have a medical condition, consult your doctor before
                  using the App
                </li>
                <li>
                  Nutritional information may not be 100% accurate; verify
                  important information independently
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Intellectual Property
              </h2>
              <p>
                The App, including its content, features, and functionality, is
                owned by us and is protected by copyright, trademark, and other
                intellectual property laws. You may not copy, modify,
                distribute, or create derivative works based on the App.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Limitation of Liability
              </h2>
              <p>
                To the maximum extent permitted by law, we shall not be liable
                for any indirect, incidental, special, consequential, or
                punitive damages, including loss of data, profits, or goodwill,
                arising from your use of the App.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Disclaimer of Warranties
              </h2>
              <p>
                The App is provided &quot;as is&quot; and &quot;as available&quot; without
                warranties of any kind, either express or implied. We do not
                guarantee that the App will be uninterrupted, error-free, or
                secure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Termination
              </h2>
              <p>
                We reserve the right to terminate or suspend your access to the
                App at any time, without notice, for conduct that we believe
                violates these Terms or is harmful to other users, us, or third
                parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Changes to Terms
              </h2>
              <p>
                We may modify these Terms at any time. We will notify you of
                material changes through the App. Continued use of the App after
                changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Governing Law
              </h2>
              <p>
                These Terms shall be governed by and construed in accordance
                with applicable laws, without regard to conflict of law
                principles.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-light-900 mb-4">
                Contact Us
              </h2>
              <p>
                If you have any questions about these Terms, please contact us
                through the app&apos;s support feature or email us at
                support@trysolia.com.
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
