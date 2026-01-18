import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";

export const metadata: Metadata = {
  title: "Solia - AI-Powered Fitness & Nutrition Tracking",
  description:
    "Track nutrition, workouts, and health with AI-powered insights. Snap photos for instant food analysis, get personalized coaching, and achieve your fitness goals.",
  keywords: [
    "fitness app",
    "nutrition tracking",
    "calorie counter",
    "AI food analysis",
    "meal planning",
    "workout tracker",
    "Apple Health",
    "iOS fitness app",
  ],
  authors: [{ name: "Solia" }],
  openGraph: {
    title: "Solia - Your AI-Powered Fitness Companion",
    description:
      "Track nutrition, workouts, and health with intelligent insights. Download free on iOS.",
    type: "website",
    locale: "en_US",
    siteName: "Solia",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solia - AI-Powered Fitness Tracking",
    description:
      "Your personal AI fitness coach in your pocket. Track meals, workouts, and health.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
