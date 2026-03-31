import Link from "next/link";
import { images } from "@/lib/images";
import {
  ArchetypeSelector,
  DynamicShelf,
  FeaturedCandle,
  NewsletterForm,
} from "./components";

export default function Home() {
  return (
    <>
      {/* ===== HERO (full viewport) ===== */}
      <section
        className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: `url(${images.heroLibrary})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-transparent" />

        {/* Top-left coordinate label */}
        <span className="relative z-10 absolute top-24 left-6 md:left-16 font-label text-[0.6rem] text-primary tracking-[0.25em] uppercase">
          Est. 2024 &middot; Houston, TX
        </span>

        <div className="max-w-5xl relative z-10">
          <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-light text-on-surface tracking-tight leading-[0.9] mb-6">
            Fable &amp; Ember
          </h1>
          <p className="font-cormorant italic text-on-surface-variant text-xl md:text-2xl max-w-xl">
            Every reader has a world. We help you find yours.
          </p>
        </div>

        {/* Bottom scroll indicator */}
        <div className="relative z-10 absolute bottom-12 left-6 md:left-16 flex flex-col gap-3">
          <div
            className="w-16 h-px"
            style={{ background: "rgba(212,145,58,0.4)" }}
          />
          <span className="font-label text-[0.6rem] text-outline tracking-[0.2em] uppercase">
            Scroll to discover &darr;
          </span>
        </div>

        {/* Micro-detail bottom-right */}
        <span className="relative z-10 absolute bottom-12 right-6 md:right-16 font-label text-[0.5rem] text-outline-variant tracking-widest uppercase">
          29.7604&deg; N, 95.3698&deg; W
        </span>
      </section>

      {/* ===== ARCHETYPE SELECTOR ===== */}
      <section className="py-36 md:py-44 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-4">
              Select Your Archetype
            </span>
            <h2 className="font-cormorant text-3xl md:text-4xl font-light text-on-surface">
              What kind of story do you belong in?
            </h2>
          </div>
          <ArchetypeSelector />
        </div>
      </section>

      {/* ===== DYNAMIC SHELF ===== */}
      <section className="py-36 md:py-44 px-6 md:px-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-4">
            Curated for Your Archetype
          </span>
          <h2 className="font-headline text-4xl md:text-5xl font-light text-on-surface mb-12">
            Your Shelf
          </h2>
          <DynamicShelf />
        </div>
      </section>

      {/* ===== FEATURED: THE HEARTH ===== */}
      <section className="bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <FeaturedCandle />
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="py-36 md:py-44 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary text-6xl font-headline leading-none block mb-4">
              &ldquo;
            </span>
            <p className="font-headline text-2xl md:text-3xl font-light text-on-surface leading-relaxed">
              Fable &amp; Ember began at the bar. Two women who stayed too late
              talking about books, and started wondering why no one had made a
              candle that actually smelled like the worlds they loved.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-body text-on-surface-variant leading-relaxed">
              So they did. Every candle in this shop was made by hand, named for
              a mood, and tested by readers who know the difference between good
              atmosphere and great atmosphere.
            </p>
            <Link
              href="/tavern"
              className="font-label text-sm text-primary hover:text-[#ffd9a0] tracking-wide mt-4"
            >
              Meet us at the Tavern &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER — THE TAVERN LEDGER ===== */}
      <section className="relative py-36 md:py-44 px-6 md:px-16 overflow-hidden">
        {/* Forest background */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${images.heroForest})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-surface-container-low/90" />

        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="font-headline text-4xl md:text-5xl font-light text-on-surface mb-4">
            Join the Tavern Ledger
          </h2>
          <p className="font-cormorant italic text-on-surface-variant text-lg mb-10">
            New releases. Rare finds. The occasional reading recommendation from
            behind the bar.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
