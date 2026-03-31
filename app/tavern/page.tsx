export const metadata = {
  title: "The Tavern — Fable & Ember",
};

export default function TavernPage() {
  return (
    <>
      <div className="page-header">
        <h1 style={{ fontFamily: "var(--font-cormorant)" }}>The Tavern</h1>
        <p>Every great story starts somewhere. Ours started at the bar.</p>
      </div>

      {/* ===== STORY ===== */}
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="tavern-story">
          <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.15rem" }}>
            Fable &amp; Ember was born on a Tuesday night, somewhere between the second
            glass of wine and a heated debate about whether enemies-to-lovers is a trope
            or a lifestyle.
          </p>
          <p>
            Two friends. A shared love of fantasy that bordered on obsession. And a simple
            question: why did no candle actually smell like the worlds we spent half our
            lives living in?
          </p>
          <p>So we made them.</p>
          <p>
            Every candle in this shop was made by hand, named for a mood, and tested by
            readers who know the difference between good atmosphere and great atmosphere.
            We are not a factory. We are two women who believe the right scent can pull you
            deeper into a story you never want to leave.
          </p>
          <p>
            The name comes from both of us. The fable &mdash; because every great story
            deserves to be told. The ember &mdash; because the right light changes
            everything.
          </p>
        </div>
      </section>

      {/* ===== WHAT WE BELIEVE ===== */}
      <section className="section-dark">
        <div className="section-inner">
          <div className="section-header">
            <h2 style={{ fontFamily: "var(--font-cormorant)" }}>What We Believe</h2>
          </div>
          <div className="beliefs">
            <div className="belief" style={{ fontFamily: "var(--font-cormorant)" }}>
              &ldquo;Books deserve ceremony.&rdquo;
            </div>
            <div className="belief" style={{ fontFamily: "var(--font-cormorant)" }}>
              &ldquo;Atmosphere is not optional.&rdquo;
            </div>
            <div className="belief" style={{ fontFamily: "var(--font-cormorant)" }}>
              &ldquo;The right candle is the one that smells like home.&rdquo;
            </div>
          </div>
        </div>
      </section>

      {/* ===== FIND US ===== */}
      <section className="section">
        <div className="section-header">
          <h2 style={{ fontFamily: "var(--font-cormorant)" }}>Find Us</h2>
        </div>
        <div className="find-us">
          <p>
            We are online for now &mdash; but we are always at the bar if you know where
            to look.
          </p>
          <p>
            <a
              href="https://instagram.com/fabledembers"
              target="_blank"
              rel="noopener noreferrer"
            >
              @fabledembers
            </a>
          </p>
          <p>
            <a href="mailto:hello@fableandember.shop">hello@fableandember.shop</a>
          </p>
        </div>
      </section>
    </>
  );
}
