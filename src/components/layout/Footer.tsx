import Link from "next/link";
import { Sun } from "lucide-react";
import { APP_NAME, FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-light-100">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Logo and Copyright */}
          <div className="flex flex-col items-center gap-4 md:items-start">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full corner-superellipse/2 bg-coral-500">
                <Sun className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-lg font-semibold text-light-900">
                {APP_NAME}
              </span>
            </Link>
            <p className="text-sm text-light-500">
              &copy; {currentYear} {APP_NAME}. All rights reserved.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-light-600 transition-colors hover:text-light-900"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/privacy"
              className="text-sm text-light-600 transition-colors hover:text-light-900"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-light-600 transition-colors hover:text-light-900"
            >
              Terms
            </Link>
          </nav>
        </div>

        {/* Bottom Note */}
        <div className="mt-8 pt-8 text-center">
          <p className="text-xs text-light-500">
            Made with care for your health journey. This app uses AI powered by
            OpenAI.
          </p>
        </div>
      </div>
    </footer>
  );
}
