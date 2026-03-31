import { notFound } from "next/navigation";
import Link from "next/link";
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
      {/* Product section */}
      <section className="pt-28 pb-16 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-12">
            <span className="font-label text-[0.6rem] uppercase tracking-[0.2em] text-outline">
              <Link href="/candles" className="text-outline hover:text-primary">
                Candles
              </Link>
              {" / "}
              <span className="text-on-surface-variant">{candle.name}</span>
            </span>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-12 md:gap-16">
            {/* Left column — info (55%) */}
            <div className="md:col-span-6">
              <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary block mb-6">
                Candle No. {candle.number}
              </span>

              <h1 className="font-headline text-5xl md:text-7xl font-light text-on-surface mb-4 leading-[0.9]">
                {candle.name}
              </h1>

              <p className="font-cormorant italic text-on-surface-variant text-xl mb-8">
                &ldquo;{candle.tagline}&rdquo;
              </p>

              <p className="font-label text-lg text-on-surface tracking-wider mb-8">
                {candle.price}
              </p>

              {/* Variants + CTA */}
              <VariantSelector variants={candle.variants} />

              {/* Scent profile */}
              <div className="mt-12 mb-8">
                <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary block mb-4">
                  Scent Profile
                </span>
                {candle.scent.map((note) => (
                  <p
                    key={note}
                    className="font-body text-on-surface-variant text-sm mb-1.5 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary inline-block flex-shrink-0" />
                    {note}
                  </p>
                ))}
              </div>

              {/* Lore */}
              <blockquote className="font-cormorant italic text-[#d6c3b1] text-lg leading-relaxed pl-6 border-l-2 border-primary-container">
                &ldquo;{candle.lore}&rdquo;
              </blockquote>
            </div>

            {/* Right column — decorative (45%) */}
            <div className="md:col-span-5 flex flex-col items-center justify-center min-h-[400px]">
              {/* Amber glow orb */}
              <div
                className="w-56 h-56 md:w-72 md:h-72"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212,145,58,0.25) 0%, rgba(212,145,58,0.08) 40%, transparent 70%)",
                  filter: "blur(25px)",
                }}
              />
              {/* Tags as archival stamps */}
              <div className="flex flex-wrap gap-2 mt-8 justify-center">
                {candle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-label text-[0.55rem] font-bold uppercase tracking-[0.15em] bg-primary text-on-primary px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Micro-detail */}
              <span className="font-label text-[0.5rem] text-outline-variant tracking-widest uppercase mt-8">
                F&E · {candle.archetype} · NO.{candle.number}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Reading Companion — full width */}
      <section className="px-6 md:px-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <ReadingCompanion />
        </div>
      </section>
    </>
  );
}
