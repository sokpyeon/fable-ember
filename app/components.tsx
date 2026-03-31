"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { type Archetype, archetypeMap } from "@/lib/data";

/* ==================== NAV TOGGLE ==================== */

export function NavToggle() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden text-on-surface-variant hover:text-primary transition-colors"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          {open ? (
            <path d="M6 6l12 12M6 18L18 6" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>
      {open && (
        <div
          className="fixed inset-0 top-16 z-40 md:hidden"
          style={{ background: "rgba(21,19,16,0.95)", backdropFilter: "blur(16px)" }}
        >
          <ul className="flex flex-col items-center gap-8 pt-16">
            <li>
              <Link
                href="/candles"
                className="font-label text-lg tracking-widest uppercase text-on-surface-variant hover:text-primary"
                onClick={() => setOpen(false)}
              >
                Candles
              </Link>
            </li>
            <li>
              <Link
                href="/books"
                className="font-label text-lg tracking-widest uppercase text-on-surface-variant hover:text-primary"
                onClick={() => setOpen(false)}
              >
                Books
              </Link>
            </li>
            <li>
              <Link
                href="/tavern"
                className="font-label text-lg tracking-widest uppercase text-on-surface-variant hover:text-primary"
                onClick={() => setOpen(false)}
              >
                The Tavern
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}

/* ==================== ARCHETYPE SELECTOR ==================== */

export function ArchetypeSelector() {
  const [selected, setSelected] = useState<Archetype | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("readerProfile") as Archetype | null;
    if (stored && stored in archetypeMap) setSelected(stored);
  }, []);

  const handleSelect = (key: Archetype) => {
    setSelected(key);
    localStorage.setItem("readerProfile", key);
    window.dispatchEvent(new Event("profileChanged"));
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {(Object.keys(archetypeMap) as Archetype[]).map((key) => {
        const a = archetypeMap[key];
        const isSelected = selected === key;
        return (
          <div
            key={key}
            className={`relative bg-surface-container-high p-6 md:p-8 cursor-pointer transition-all duration-300 ${
              isSelected
                ? "border-l-[3px] border-l-primary shadow-amber-glow"
                : "border-l-[3px] border-l-transparent hover:bg-surface-container-highest"
            }`}
            onClick={() => handleSelect(key)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleSelect(key)}
          >
            {/* Archival stamp */}
            <span className="absolute top-3 right-3 font-label text-[0.55rem] font-bold uppercase tracking-[0.15em] bg-primary text-on-primary px-2 py-0.5">
              {a.stamp}
            </span>
            <div className="text-3xl md:text-4xl mb-4 text-primary">
              {a.emoji}
            </div>
            <h3 className="font-label text-sm font-bold uppercase tracking-wider text-on-surface mb-2">
              {a.label}
            </h3>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              {a.tagline}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* ==================== DYNAMIC SHELF ==================== */

export function DynamicShelf() {
  const [profile, setProfile] = useState<Archetype | null>(null);

  useEffect(() => {
    const load = () => {
      const stored = localStorage.getItem("readerProfile") as Archetype | null;
      if (stored && stored in archetypeMap) setProfile(stored);
    };
    load();
    window.addEventListener("profileChanged", load);
    return () => window.removeEventListener("profileChanged", load);
  }, []);

  if (!profile) {
    return (
      <p className="text-center text-on-surface-variant font-cormorant italic text-lg py-12">
        Choose your story above to see your personalized shelf.
      </p>
    );
  }

  const data = archetypeMap[profile];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Candle card — spans left */}
      <div className="bg-surface-container p-8 md:p-10 shadow-amber-ambient">
        <span className="font-label text-[0.6rem] font-bold uppercase tracking-[0.15em] text-primary mb-4 block">
          Your Candle
        </span>
        <h4 className="font-headline text-2xl font-light text-on-surface mb-2">
          {data.candle.name}
        </h4>
        <p className="font-body text-sm text-on-surface-variant mb-3">
          {data.candle.scent}
        </p>
        <p className="font-cormorant italic text-on-surface-variant text-base mb-6">
          &ldquo;{data.candle.lore}&rdquo;
        </p>
        <Link
          href={`/products/${data.candle.slug}`}
          className="font-label text-sm text-primary hover:text-[#ffd9a0] tracking-wide"
        >
          Explore this candle &rarr;
        </Link>
      </div>

      {/* Book cards — right */}
      {data.books.map((book) => (
        <div
          key={book.title}
          className="bg-surface-container p-8 md:p-10 shadow-amber-ambient"
        >
          <span className="font-label text-[0.6rem] font-bold uppercase tracking-[0.15em] text-primary mb-4 block">
            Recommended Read
          </span>
          <h4 className="font-headline text-xl font-medium text-on-surface mb-1">
            {book.title}
          </h4>
          <p className="font-label text-xs text-outline tracking-wider uppercase mb-2">
            {book.author}
          </p>
          <p className="font-body text-sm text-on-surface-variant mb-4">
            {book.vibe}
          </p>
          <a
            href={book.link}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-sm text-primary hover:text-[#ffd9a0] tracking-wide"
          >
            Find it &rarr;
          </a>
        </div>
      ))}
    </div>
  );
}

/* ==================== FEATURED CANDLE ==================== */

export function FeaturedCandle() {
  const [variant, setVariant] = useState<"cotton" | "wooden">("cotton");

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-0 items-center">
      {/* Text — left 60% */}
      <div className="md:col-span-3 p-8 md:p-16">
        <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary block mb-6">
          Featured &middot; Candle No. 001
        </span>
        <h2 className="font-headline text-5xl md:text-6xl font-light text-on-surface mb-4">
          The Hearth
        </h2>
        <p className="font-cormorant italic text-on-surface-variant text-xl mb-8">
          &ldquo;For the reader who never left the forest.&rdquo;
        </p>

        {/* Scent profile */}
        <div className="mb-8">
          {["Firewood", "Aged oak", "Cedar", "Clove"].map((note) => (
            <p key={note} className="font-body text-on-surface-variant text-sm mb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-primary inline-block flex-shrink-0" />
              {note}
            </p>
          ))}
        </div>

        {/* Lore */}
        <blockquote className="font-cormorant italic text-[#d6c3b1] text-lg leading-relaxed pl-6 border-l-2 border-primary-container mb-8">
          &ldquo;They say if you light The Hearth at midnight and open a book you have never read, the smoke will carry you into its pages.&rdquo;
        </blockquote>

        {/* Variants */}
        <div className="flex gap-4 mb-6">
          <button
            className={`font-label text-xs tracking-wider uppercase px-4 py-2 transition-all ${
              variant === "cotton"
                ? "bg-primary text-on-primary font-bold"
                : "bg-surface-container-high text-on-surface-variant hover:text-primary"
            }`}
            onClick={() => setVariant("cotton")}
          >
            Cotton Wick &mdash; $20
          </button>
          <button
            className={`font-label text-xs tracking-wider uppercase px-4 py-2 transition-all ${
              variant === "wooden"
                ? "bg-primary text-on-primary font-bold"
                : "bg-surface-container-high text-on-surface-variant hover:text-primary"
            }`}
            onClick={() => setVariant("wooden")}
          >
            Wooden Wick &mdash; $22
          </button>
        </div>

        <button className="bg-primary text-on-primary font-label font-bold text-sm uppercase tracking-widest px-8 py-3 hover:bg-primary-container transition-colors">
          Add to Cart
        </button>
      </div>

      {/* Decorative right — amber glow */}
      <div className="md:col-span-2 flex items-center justify-center min-h-[300px] md:min-h-[500px]">
        <div
          className="w-48 h-48 md:w-64 md:h-64"
          style={{
            background: "radial-gradient(circle, rgba(212,145,58,0.2) 0%, rgba(212,145,58,0.05) 50%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />
      </div>
    </div>
  );
}

/* ==================== NEWSLETTER FORM ==================== */

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  return submitted ? (
    <p className="text-primary font-cormorant italic text-lg">
      Welcome to the Tavern Ledger. We&apos;ll be in touch.
    </p>
  ) : (
    <form
      className="flex flex-col sm:flex-row gap-4 max-w-lg"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <input
        type="email"
        placeholder="your@email.com"
        required
        className="flex-1 bg-transparent border-b border-outline-variant text-on-surface font-body px-0 py-3 focus:outline-none focus:border-primary transition-colors placeholder:text-outline"
      />
      <button
        type="submit"
        className="bg-primary text-on-primary font-label font-bold text-sm uppercase tracking-widest px-8 py-3 hover:bg-primary-container transition-colors"
      >
        Subscribe
      </button>
    </form>
  );
}

/* ==================== PRODUCT VARIANT SELECTOR ==================== */

export function VariantSelector({
  variants,
}: {
  variants: { name: string; price: string }[];
}) {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <div className="flex gap-4 mb-6">
        {variants.map((v, i) => (
          <button
            key={v.name}
            className={`font-label text-xs tracking-wider uppercase px-4 py-2 transition-all ${
              selected === i
                ? "bg-primary text-on-primary font-bold"
                : "bg-surface-container-high text-on-surface-variant hover:text-primary"
            }`}
            onClick={() => setSelected(i)}
          >
            {v.name} &mdash; {v.price}
          </button>
        ))}
      </div>
      <button className="bg-primary text-on-primary font-label font-bold text-sm uppercase tracking-widest px-8 py-3 hover:bg-primary-container transition-colors">
        Add to Cart
      </button>
    </>
  );
}

/* ==================== READING COMPANION ==================== */

export function ReadingCompanion() {
  const [profile, setProfile] = useState<Archetype | null>(null);

  useEffect(() => {
    const load = () => {
      const stored = localStorage.getItem("readerProfile") as Archetype | null;
      if (stored && stored in archetypeMap) setProfile(stored);
    };
    load();
    window.addEventListener("profileChanged", load);
    return () => window.removeEventListener("profileChanged", load);
  }, []);

  if (!profile) {
    return (
      <div className="py-16">
        <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary block mb-4">
          Reading Companion
        </span>
        <h2 className="font-headline text-3xl font-light text-on-surface mb-3">
          This candle was chosen for you
        </h2>
        <p className="font-cormorant italic text-on-surface-variant text-lg">
          <Link href="/" className="text-primary hover:text-[#ffd9a0]">
            Select your archetype &rarr;
          </Link>
        </p>
      </div>
    );
  }

  const data = archetypeMap[profile];

  return (
    <div className="py-16">
      <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary block mb-4">
        Reading Companion
      </span>
      <h2 className="font-headline text-3xl font-light text-on-surface mb-2">
        This candle was chosen for you
      </h2>
      <p className="font-cormorant italic text-on-surface-variant text-lg mb-10">
        Based on your{" "}
        <span className="text-primary font-semibold">{data.label}</span>{" "}
        archetype
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.books.map((book) => (
          <div
            key={book.title}
            className="bg-surface-container p-8 shadow-amber-ambient"
          >
            <span className="font-label text-[0.6rem] font-bold uppercase tracking-[0.15em] text-primary mb-4 block">
              Recommended Read
            </span>
            <h4 className="font-headline text-xl font-medium text-on-surface mb-1">
              {book.title}
            </h4>
            <p className="font-label text-xs text-outline tracking-wider uppercase mb-2">
              {book.author}
            </p>
            <p className="font-body text-sm text-on-surface-variant mb-4">
              {book.vibe}
            </p>
            <a
              href={book.link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-sm text-primary hover:text-[#ffd9a0] tracking-wide"
            >
              Find it &rarr;
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
