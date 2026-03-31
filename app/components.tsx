"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { type Archetype, archetypeMap } from "@/lib/data";

/* ==================== NAV TOGGLE ==================== */

export function NavToggle() {
  const toggle = useCallback(() => {
    document.getElementById("nav-links")?.classList.toggle("open");
  }, []);

  return (
    <button className="nav-toggle" onClick={toggle} aria-label="Toggle navigation">
      &#9776;
    </button>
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
    <div className="archetype-grid">
      {(Object.keys(archetypeMap) as Archetype[]).map((key) => {
        const a = archetypeMap[key];
        return (
          <div
            key={key}
            className={`archetype-card${selected === key ? " selected" : ""}`}
            onClick={() => handleSelect(key)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleSelect(key)}
          >
            <span className="emoji">{a.emoji}</span>
            <h3 style={{ fontFamily: "var(--font-cormorant)" }}>{a.label}</h3>
            <p>{a.tagline}</p>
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
      <p style={{ textAlign: "center", color: "var(--text-muted)", fontStyle: "italic" }}>
        Choose your story above to see your personalized shelf.
      </p>
    );
  }

  const data = archetypeMap[profile];

  return (
    <div className="shelf">
      <div className="shelf-card">
        <div className="label">Your Candle</div>
        <h4 style={{ fontFamily: "var(--font-cormorant)" }}>{data.candle.name}</h4>
        <p className="scent">{data.candle.scent}</p>
        <Link href={`/products/${data.candle.slug}`} className="btn btn-outline" style={{ marginTop: "1rem", display: "inline-block", fontSize: "0.85rem", padding: "0.6rem 1.25rem" }}>
          View Candle
        </Link>
      </div>
      {data.books.map((book) => (
        <div key={book.title} className="shelf-card">
          <div className="label">Recommended Read</div>
          <h4 style={{ fontFamily: "var(--font-cormorant)" }}>{book.title}</h4>
          <p className="author">{book.author}</p>
          <a
            href={book.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "0.85rem" }}
          >
            Find it &rarr;
          </a>
        </div>
      ))}
    </div>
  );
}

/* ==================== FEATURED CANDLE VARIANTS ==================== */

export function FeaturedCandle() {
  const [variant, setVariant] = useState<"cotton" | "wooden">("cotton");

  return (
    <div className="featured">
      <h2 style={{ fontFamily: "var(--font-cormorant)" }}>The Hearth</h2>
      <p className="price">{variant === "cotton" ? "$20" : "$22"}</p>
      <p className="tagline" style={{ fontFamily: "var(--font-cormorant)" }}>
        &ldquo;For the reader who never left the forest.&rdquo;
      </p>
      <p className="scent-profile">
        <strong style={{ color: "var(--accent-amber)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Scent Profile
        </strong>
        <br />
        Firewood. Aged oak. A whisper of cedar and clove.
      </p>
      <p className="lore-entry" style={{ fontFamily: "var(--font-cormorant)" }}>
        &ldquo;They say if you light The Hearth at midnight and open a book you have never read, the smoke will carry you into its pages.&rdquo;
      </p>
      <div className="variant-pills">
        <button
          className={`variant-pill${variant === "cotton" ? " active" : ""}`}
          onClick={() => setVariant("cotton")}
        >
          Cotton Wick &mdash; $20
        </button>
        <button
          className={`variant-pill${variant === "wooden" ? " active" : ""}`}
          onClick={() => setVariant("wooden")}
        >
          Wooden Wick &mdash; $22
        </button>
      </div>
      <button className="btn">Add to Cart</button>
    </div>
  );
}

/* ==================== NEWSLETTER FORM ==================== */

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  return submitted ? (
    <p style={{ color: "var(--accent-amber)", fontStyle: "italic" }}>
      Welcome to the Tavern Ledger. We&apos;ll be in touch.
    </p>
  ) : (
    <form
      className="newsletter-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <input type="email" placeholder="your@email.com" required />
      <button type="submit" className="btn">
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
      <div className="variant-pills" style={{ justifyContent: "flex-start" }}>
        {variants.map((v, i) => (
          <button
            key={v.name}
            className={`variant-pill${selected === i ? " active" : ""}`}
            onClick={() => setSelected(i)}
          >
            {v.name} &mdash; {v.price}
          </button>
        ))}
      </div>
      <button className="btn" style={{ marginTop: "0.5rem" }}>
        Add to Cart
      </button>
    </>
  );
}

/* ==================== READING COMPANION ==================== */

export function ReadingCompanion() {
  const [profile, setProfile] = useState<Archetype | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("readerProfile") as Archetype | null;
    if (stored && stored in archetypeMap) setProfile(stored);
  }, []);

  if (!profile) {
    return (
      <div className="reading-companion">
        <h2 style={{ fontFamily: "var(--font-cormorant)" }}>This candle was chosen for you</h2>
        <p className="subtitle">
          <Link href="/">Tell us your story &rarr;</Link>
        </p>
      </div>
    );
  }

  const data = archetypeMap[profile];

  return (
    <div className="reading-companion">
      <h2 style={{ fontFamily: "var(--font-cormorant)" }}>This candle was chosen for you</h2>
      <p className="subtitle" style={{ color: "var(--text-muted)" }}>
        Based on your <strong style={{ color: "var(--accent-amber)" }}>{data.label}</strong> reader profile
      </p>
      <div className="shelf">
        {data.books.map((book) => (
          <div key={book.title} className="shelf-card">
            <div className="label">Recommended Read</div>
            <h4 style={{ fontFamily: "var(--font-cormorant)" }}>{book.title}</h4>
            <p className="author">{book.author}</p>
            <a href={book.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.85rem" }}>
              Find it &rarr;
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
