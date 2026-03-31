import type { Metadata } from "next";
import {
  Newsreader,
  Cormorant_Garamond,
  Work_Sans,
  Space_Grotesk,
} from "next/font/google";
import Script from "next/script";
import Link from "next/link";
import "./globals.css";
import { NavToggle } from "./components";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fable & Ember — A Tavern-Themed Fantasy Bookstore & Candle Shop",
  description:
    "Every reader has a world. We help you find yours. Literary candles and curated fantasy book recommendations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${cormorant.variable} ${workSans.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        {/* Glassmorphism Nav */}
        <nav
          className="fixed top-0 left-0 right-0 z-50"
          style={{
            background: "rgba(21,19,16,0.85)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
            <Link
              href="/"
              className="font-headline text-on-surface tracking-[0.2em] text-lg font-light uppercase hover:text-primary transition-colors"
            >
              Fable &amp; Ember
            </Link>
            <NavToggle />
            <ul
              className="hidden md:flex items-center gap-10"
              id="nav-links"
            >
              <li>
                <Link
                  href="/candles"
                  className="font-label text-sm tracking-widest uppercase text-on-surface-variant hover:text-primary transition-colors"
                >
                  Candles
                </Link>
              </li>
              <li>
                <Link
                  href="/books"
                  className="font-label text-sm tracking-widest uppercase text-on-surface-variant hover:text-primary transition-colors"
                >
                  Books
                </Link>
              </li>
              <li>
                <Link
                  href="/tavern"
                  className="font-label text-sm tracking-widest uppercase text-on-surface-variant hover:text-primary transition-colors"
                >
                  The Tavern
                </Link>
              </li>
            </ul>
          </div>
          <div
            className="h-px w-full"
            style={{ background: "rgba(212,145,58,0.3)" }}
          />
        </nav>

        <main className="pt-16">{children}</main>

        {/* Footer */}
        <footer className="bg-surface-container-lowest py-16 px-6 md:px-10">
          <div className="max-w-7xl mx-auto">
            <p className="font-cormorant italic text-on-surface-variant text-xl mb-6">
              &ldquo;The right light changes everything.&rdquo;
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mb-6">
              <a
                href="https://instagram.com/fabledembers"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-sm text-on-surface-variant hover:text-primary"
              >
                @fabledembers
              </a>
              <a
                href="mailto:hello@fableandember.shop"
                className="font-label text-sm text-on-surface-variant hover:text-primary"
              >
                hello@fableandember.shop
              </a>
            </div>
            <p className="font-label text-xs text-outline tracking-wider">
              &copy; {new Date().getFullYear()} Fable &amp; Ember. All rights
              reserved.
            </p>
          </div>
        </footer>

        <Script src="/cosmic-lite.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
