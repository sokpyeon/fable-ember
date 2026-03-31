import Link from "next/link";
import {
  ArchetypeSelector,
  DynamicShelf,
  FeaturedCandle,
  NewsletterForm,
} from "./components";

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <h1 style={{ fontFamily: "var(--font-cormorant)" }}>
          Welcome to Fable &amp; Ember
        </h1>
        <p>Every reader has a world. We help you find yours.</p>
        <div className="scroll-indicator">&darr;</div>
      </section>

      {/* ===== ARCHETYPE SELECTOR ===== */}
      <section className="section">
        <div className="section-header">
          <h2 style={{ fontFamily: "var(--font-cormorant)" }}>
            What kind of story do you belong in?
          </h2>
        </div>
        <ArchetypeSelector />
      </section>

      {/* ===== DYNAMIC SHELF ===== */}
      <section className="section-dark">
        <div className="section-inner">
          <div className="section-header">
            <h2 style={{ fontFamily: "var(--font-cormorant)" }}>Your Shelf</h2>
            <p>Curated for your reader soul.</p>
          </div>
          <DynamicShelf />
        </div>
      </section>

      {/* ===== FEATURED CANDLE ===== */}
      <section className="section-dark" style={{ background: "var(--bg-main)" }}>
        <div className="section-inner">
          <FeaturedCandle />
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="section">
        <div className="about-preview">
          <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem" }}>
            &ldquo;Fable &amp; Ember began at the bar. Two women who stayed too late talking
            about books, and started wondering why no one had made a candle that actually
            smelled like the worlds they loved. So they did.&rdquo;
          </p>
          <Link href="/tavern" className="btn btn-outline">
            Meet us at the Tavern &rarr;
          </Link>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="section-dark">
        <div className="section-inner newsletter">
          <h2 style={{ fontFamily: "var(--font-cormorant)" }}>
            Join the Tavern Ledger
          </h2>
          <NewsletterForm />
          <p className="subtext">
            New releases. Rare finds. The occasional reading recommendation from behind the bar.
          </p>
        </div>
      </section>
    </>
  );
}
