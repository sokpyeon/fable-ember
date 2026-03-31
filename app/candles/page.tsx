import Link from "next/link";
import Image from "next/image";
import { candles } from "@/lib/data";
import { images } from "@/lib/images";

const candleImageMap: Record<string, string> = {
  hearth: images.candleAmber,
  nightshade: images.candleDark,
  emberfall: images.candleFlame,
  "witching-hour": images.candleTaper,
};

export const metadata = {
  title: "Candles — Fable & Ember",
};

export default function CandlesPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-20 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto">
          <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-4">
            The Collection
          </span>
          <h1 className="font-headline text-6xl md:text-7xl font-light text-on-surface">
            Candles
          </h1>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {candles.map((candle) => (
            <div
              key={candle.slug}
              className="bg-surface-container-high relative shadow-amber-ambient overflow-hidden"
            >
              {/* Candle image */}
              <div className="relative h-[200px] w-full overflow-hidden">
                <Image
                  src={candleImageMap[candle.slug] || images.candleAmber}
                  alt={candle.name}
                  fill
                  className="object-cover"
                  style={{ filter: "grayscale(0.2)" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="p-8 md:p-10">
                {/* Top labels */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-label text-[0.6rem] font-bold uppercase tracking-[0.15em] text-outline">
                    Candle No. {candle.number}
                  </span>
                  <span className="font-label text-[0.55rem] font-bold uppercase tracking-[0.15em] bg-primary text-on-primary px-2 py-0.5">
                    {candle.archetype}
                  </span>
                </div>

                {/* Name */}
                <h2 className="font-headline text-3xl md:text-4xl font-light text-on-surface mb-3">
                  {candle.name}
                </h2>

                {/* Tagline */}
                <p className="font-cormorant italic text-on-surface-variant text-lg mb-6">
                  &ldquo;{candle.tagline}&rdquo;
                </p>

                {/* Scent profile */}
                <div className="mb-6">
                  {candle.scent.map((note) => (
                    <p
                      key={note}
                      className="font-body text-sm text-on-surface-variant mb-1 flex items-center gap-2"
                    >
                      <span className="text-primary">—</span>
                      {note}
                    </p>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {candle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[0.55rem] font-bold uppercase tracking-[0.15em] bg-primary text-on-primary px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-6" style={{ borderTop: "1px solid rgba(212,145,58,0.2)" }}>
                  <span className="font-label text-sm text-on-surface tracking-wider">
                    {candle.price}
                  </span>
                  <Link
                    href={`/products/${candle.slug}`}
                    className="bg-primary text-on-primary font-label font-bold text-xs uppercase tracking-widest px-6 py-2.5 hover:bg-primary-container transition-colors"
                  >
                    View Candle
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
