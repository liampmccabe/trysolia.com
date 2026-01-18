"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Menu, X } from "lucide-react";
import { APP_NAME, NAV_LINKS, APP_STORE_URL } from "@/lib/constants";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
        <nav className="flex h-14 items-center gap-2 rounded-full corner-superellipse/2 bg-light-900 px-2 shadow-lg">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 pl-2 pr-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full corner-superellipse/2 bg-white">
              <Sun className="h-5 w-5 text-light-900" strokeWidth={2} />
            </div>
            <span className="text-lg font-semibold text-white">
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-light-300 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center font-medium rounded-full corner-superellipse/2 transition-all duration-200 bg-coral-500 text-white hover:bg-coral-600 active:scale-[0.98] px-4 py-2 text-sm"
            >
              Download app
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-light-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl corner-superellipse/2 bg-light-900 shadow-lg md:hidden"
          >
            <nav className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-3 px-4 text-base font-medium text-light-300 hover:text-white rounded-xl corner-superellipse/2 hover:bg-light-800 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full font-medium rounded-full corner-superellipse/2 transition-all duration-200 bg-coral-500 text-white hover:bg-coral-600 active:scale-[0.98] px-6 py-3 text-base"
                >
                  Download app
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
