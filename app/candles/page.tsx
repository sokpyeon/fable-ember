import Link from "next/link";
import { candles } from "@/lib/data";

export const metadata = {
  title: "Candles — Fable & Ember",
};

export default function CandlesPage() {
  return (
    <>
      <div className="page-header">
        <h1 style={{ fontFamily: "var(--font-cormorant)" }}>The Collection</h1>
        <p>Literary candles made by hand, named for a mood, tested by readers.</p>
      </div>

      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="candle-grid">
          {candles.map((candle) => (
            <div key={candle.slug} className="candle-card">
              <h3 style={{ fontFamily: "var(--font-cormorant)" }}>{candle.name}</h3>
              <p className="price">{candle.price}</p>
              <p className="scent">{candle.scent}</p>
              <p className="lore">&ldquo;{candle.lore}&rdquo;</p>
              <div className="tag-list">
                {candle.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <Link href={`/products/${candle.slug}`} className="btn">
                View Candle
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
