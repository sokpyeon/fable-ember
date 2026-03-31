import Link from "next/link";
import Image from "next/image";
import { candles } from "@/lib/data";
import { images } from "@/lib/images";
import { ArchetypeSelector, DynamicShelf } from "../components";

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
      {/* ---- HEADER ---- */}
      <section className="pt-36 pb-16 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto">
          <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-4">
            The Collection
          </span>
          <h1 className="font-headline text-7xl md:text-9xl font-light text-on-surface leading-[0.9] mb-6">
            Candles
          </h1>
          <p className="font-cormorant italic text-on-surface-variant text-xl max-w-xl">
            Each one is named for a mood, made by hand, and tested by readers who know the difference.
          </p>
        </div>
      </section>

      {/* ---- ARCHETYPE DISCOVERY ---- */}
      <section className="py-20 px-6 md:px-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-4">
              Find Your Match
            </span>
            <h2 className="font-cormorant text-3xl md:text-4xl font-light text-on-surface mb-2">
              What kind of story do you belong in?
            </h2>
            <p className="font-body text-sm text-on-surface-variant">
              Select your archetype — we'll surface the candle made for you.
            </p>
          </div>
          <ArchetypeSelector />
        </div>
      </section>

      {/* ---- DYNAMIC SHELF ---- */}
      <section className="py-20 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto">
          <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-4">
            Curated for You
          </span>
          <h2 className="font-headline text-4xl md:text-5xl font-light text-on-surface mb-12">
            Your Shelf
          </h2>
          <DynamicShelf />
        </div>
      </section>

      {/* ---- FULL COLLECTION ---- */}
      <section className="py-20 px-6 md:px-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-4">
              All Candles
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-light text-on-surface">
              The Full Collection
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {candles.map((candle) => (
              <div
                key={candle.slug}
                className="bg-surface-container-high relative shadow-amber-ambient overflow-hidden"
              >
                <div className="relative h-[220px] w-full overflow-hidden">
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
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-label text-[0.6rem] font-bold uppercase tracking-[0.15em] text-outline">
                      Candle No. {candle.number}
                    </span>
                    <span className="font-label text-[0.55rem] font-bold uppercase tracking-[0.15em] bg-primary text-on-primary px-2 py-0.5">
                      {candle.archetype}
                    </span>
                  </div>

                  <h2 className="font-headline text-3xl md:text-4xl font-light text-on-surface mb-3">
                    {candle.name}
                  </h2>
                  <p className="font-cormorant italic text-on-surface-variant text-lg mb-6">
                    &ldquo;{candle.tagline}&rdquo;
                  </p>

                  <div className="mb-6">
                    {candle.scent.map((note) => (
                      <p key={note} className="font-body text-sm text-on-surface-variant mb-1 flex items-center gap-2">
                        <span className="text-primary">—</span>
                        {note}
                      </p>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {candle.tags.map((tag) => (
                      <span key={tag} className="font-label text-[0.55rem] font-bold uppercase tracking-[0.15em] bg-primary text-on-primary px-2 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>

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
        </div>
      </section>
    </>
  );
}
