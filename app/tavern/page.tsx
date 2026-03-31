import { images } from "@/lib/images";

export const metadata = {
  title: "The Tavern — Fable & Ember",
};

export default function TavernPage() {
  return (
    <>
      {/* Hero — overlapping text */}
      <section className="relative pt-32 pb-24 px-6 md:px-16 overflow-hidden">
        {/* Full-width tavern background */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url(${images.tavern})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-background/80" />

        <div className="max-w-7xl mx-auto relative z-10">
          <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-6">
            Fable &amp; Ember &middot; Est. 2024
          </span>
          <h1 className="font-headline text-7xl md:text-9xl font-light text-on-surface tracking-tight leading-[0.85] mb-8">
            The Tavern
          </h1>
          <p className="font-cormorant italic text-on-surface-variant text-xl md:text-2xl max-w-xl">
            Every great story starts somewhere. Ours started at the bar.
          </p>
        </div>
      </section>

      {/* Editorial story */}
      <section className="relative py-36 px-6 md:px-16 overflow-hidden">
        {/* Parchment texture background */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url(${images.parchment})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-surface-container-lowest/95" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Pull quote left */}
          <div className="md:col-span-5">
            <p className="font-cormorant italic text-2xl md:text-3xl text-on-surface leading-relaxed">
              &ldquo;Fable &amp; Ember was born on a Tuesday night, somewhere
              between the second glass of wine and a heated debate about whether
              enemies-to-lovers is a trope or a lifestyle.&rdquo;
            </p>
          </div>

          {/* Body copy right */}
          <div className="md:col-span-7 md:col-start-6">
            <div className="space-y-6 font-body text-on-surface-variant leading-relaxed">
              <p>
                Two friends. A shared love of fantasy that bordered on obsession.
                And a simple question: why did no candle actually smell like the
                worlds we spent half our lives living in?
              </p>
              <p>So we made them.</p>
              <p>
                Every candle in this shop was made by hand, named for a mood, and
                tested by readers who know the difference between good atmosphere
                and great atmosphere. We are not a factory. We are two women who
                believe the right scent can pull you deeper into a story you
                never want to leave.
              </p>
              <p>
                The name comes from both of us. The fable — because every great
                story deserves to be told. The ember — because the right light
                changes everything.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Belief statements */}
      <section className="py-36 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto">
          <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-16">
            What We Believe
          </span>

          <div className="space-y-16">
            {[
              "Books deserve ceremony.",
              "Atmosphere is not optional.",
              "The right candle is the one that smells like home.",
            ].map((belief) => (
              <blockquote
                key={belief}
                className="font-headline text-3xl md:text-4xl font-light text-on-surface pl-8 border-l-[3px] border-l-primary leading-snug"
              >
                &ldquo;{belief}&rdquo;
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Find Us */}
      <section className="py-36 px-6 md:px-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-6">
            Find Us
          </span>
          <p className="font-body text-on-surface-variant leading-relaxed mb-8 max-w-lg">
            We are online for now — but we are always at the bar if you know
            where to look.
          </p>
          <div className="flex flex-col gap-4">
            <a
              href="https://instagram.com/fabledembers"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-lg text-primary hover:text-[#ffd9a0] tracking-wide"
            >
              @fabledembers
            </a>
            <a
              href="mailto:hello@fableandember.shop"
              className="font-label text-lg text-primary hover:text-[#ffd9a0] tracking-wide"
            >
              hello@fableandember.shop
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
