import Link from "next/link";
import { images } from "@/lib/images";

export default function Home() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between px-6 md:px-16 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage: `url(${images.heroLibrary})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Gradient — heavier at bottom so nav + links are legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background/95" />

      {/* Top-left coordinate */}
      <span className="relative z-10 pt-36 font-label text-[0.6rem] text-primary tracking-[0.25em] uppercase self-start">
        Est. 2024 &middot; Houston, TX
      </span>

      {/* Center content */}
      <div className="max-w-5xl relative z-10 flex-1 flex flex-col justify-center py-20">
        <h1 className="font-headline text-7xl md:text-9xl lg:text-[11rem] font-light text-on-surface tracking-tight leading-[0.88] mb-8">
          Fable<br />&amp; Ember
        </h1>
        <p className="font-cormorant italic text-on-surface-variant text-xl md:text-2xl max-w-lg mb-14">
          Every reader has a world. We help you find yours.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 items-center">
          <Link
            href="/candles"
            className="font-label text-xs font-bold uppercase tracking-[0.2em] bg-primary-container text-on-primary px-8 py-4 hover:bg-primary transition-colors"
          >
            Explore Candles
          </Link>
          <Link
            href="/books"
            className="font-label text-xs font-bold uppercase tracking-[0.2em] text-primary border border-outline-variant px-8 py-4 hover:border-primary transition-colors"
          >
            Browse Books
          </Link>
        </div>
      </div>

      {/* Bottom row */}
      <div className="relative z-10 pb-12 flex justify-between items-end">
        <div className="flex flex-col gap-3">
          <div className="w-16 h-px" style={{ background: "rgba(212,145,58,0.4)" }} />
          <span className="font-label text-[0.6rem] text-outline tracking-[0.2em] uppercase">
            Candles · Books · The Tavern
          </span>
        </div>
        <span className="font-label text-[0.5rem] text-outline-variant tracking-widest uppercase">
          29.7604° N, 95.3698° W
        </span>
      </div>
    </section>
  );
}
