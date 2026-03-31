import { notFound } from "next/navigation";
import { candles } from "@/lib/data";
import { VariantSelector, ReadingCompanion } from "@/app/components";

export function generateStaticParams() {
  return candles.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const candle = candles.find((c) => c.slug === params.slug);
  if (!candle) return { title: "Not Found — Fable & Ember" };
  return { title: `${candle.name} — Fable & Ember` };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const candle = candles.find((c) => c.slug === params.slug);
  if (!candle) notFound();

  return (
    <>
      <section className="section" style={{ paddingTop: "7rem" }}>
        <div className="product-layout">
          {/* Candle Visual */}
          <div className="candle-visual">
            <div className="candle-body">
              <div className="candle-flame" />
              <div className="candle-jar" />
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <h1 style={{ fontFamily: "var(--font-cormorant)" }}>{candle.name}</h1>
            <p className="price">{candle.price}</p>

            <p className="scent-label">Scent Profile</p>
            <p className="scent">{candle.scent}</p>

            <p className="lore" style={{ fontFamily: "var(--font-cormorant)" }}>
              &ldquo;{candle.lore}&rdquo;
            </p>

            <div className="tag-list">
              {candle.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            {candle.variants && <VariantSelector variants={candle.variants} />}
          </div>
        </div>

        {/* Reading Companion */}
        <ReadingCompanion />
      </section>
    </>
  );
}
