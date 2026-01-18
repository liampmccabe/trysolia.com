import { redirect } from "next/navigation";
import { Metadata } from "next";
import { APP_NAME, APP_STORE_URL } from "@/lib/constants";

interface Props {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  return {
    title: `Join ${APP_NAME} - Referral`,
    description: `You've been invited to try ${APP_NAME}! Download now and start your fitness journey with AI-powered insights.`,
    openGraph: {
      title: `Join ${APP_NAME}`,
      description: `A friend invited you to ${APP_NAME}. Track nutrition, workouts, and health with AI-powered insights.`,
    },
  };
}

export default async function ReferralRedirectPage({ params }: Props) {
  const { code } = await params;

  // In a real implementation, you would:
  // 1. Log this referral code to your analytics/database
  // 2. Set a cookie so the app can read the referral code
  // 3. Redirect to App Store with campaign tracking

  // For now, we'll show a brief page then redirect
  // The App Store URL could include campaign parameters
  const appStoreUrlWithTracking = `${APP_STORE_URL}?referral=${code}`;

  // Redirect to App Store
  redirect(appStoreUrlWithTracking);
}
