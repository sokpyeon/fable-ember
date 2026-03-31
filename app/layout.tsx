import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Script from "next/script";
import Link from "next/link";
import "./globals.css";
import { NavToggle } from "./components";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}
      >
        <nav className="nav">
          <Link href="/" className="nav-wordmark" style={{ fontFamily: "var(--font-cormorant)" }}>
            Fable &amp; Ember
          </Link>
          <NavToggle />
          <ul className="nav-links" id="nav-links">
            <li><Link href="/candles">Candles</Link></li>
            <li><Link href="/books">Books</Link></li>
            <li><Link href="/tavern">The Tavern</Link></li>
          </ul>
        </nav>

        <main>{children}</main>

        <footer className="footer">
          <p className="footer-tagline" style={{ fontFamily: "var(--font-cormorant)" }}>
            &ldquo;The right light changes everything.&rdquo;
          </p>
          <div className="footer-links">
            <a
              href="https://instagram.com/fabledembers"
              target="_blank"
              rel="noopener noreferrer"
            >
              @fabledembers
            </a>
            <a href="mailto:hello@fableandember.shop">hello@fableandember.shop</a>
          </div>
          <p>&copy; {new Date().getFullYear()} Fable &amp; Ember. All rights reserved.</p>
        </footer>

        <Script src="/cosmic-lite.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
