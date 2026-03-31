import Image from "next/image";
import { booksByCategory } from "@/lib/data";
import { images } from "@/lib/images";

export const metadata = {
  title: "Books — Fable & Ember",
};

export default function BooksPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 md:px-16 overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url(${images.bookAncient})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-background/85" />

        <div className="max-w-7xl mx-auto relative z-10">
          <span className="font-label text-[0.65rem] font-bold uppercase tracking-[0.25em] text-primary block mb-4">
            Curated Reading Lists
          </span>
          <h1 className="font-headline text-6xl md:text-8xl font-light text-on-surface mb-4">
            The Library
          </h1>
          <p className="font-cormorant italic text-on-surface-variant text-xl">
            Books for every kind of reader.
          </p>
        </div>
      </section>

      {/* Featured book stack image */}
      <section className="px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-[240px] w-full max-w-2xl overflow-hidden">
            <Image
              src={images.bookStack}
              alt="Stack of books"
              fill
              className="object-cover"
              style={{ filter: "grayscale(0.2)" }}
              sizes="(max-width: 768px) 100vw, 672px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-6 md:px-16 bg-background">
        <div className="max-w-7xl mx-auto">
          {booksByCategory.map((cat, catIdx) => (
            <div key={cat.category} className="mb-24 last:mb-0">
              {/* Amber rule separator */}
              {catIdx > 0 && (
                <div
                  className="h-px w-full mb-16"
                  style={{ background: "rgba(212,145,58,0.2)" }}
                />
              )}

              <h2 className="font-headline text-3xl md:text-4xl font-light text-on-surface mb-12">
                {cat.category}
              </h2>

              <div className="grid grid-cols-1 gap-10">
                {cat.books.map((book) => (
                  <div
                    key={book.title}
                    className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-16 group"
                  >
                    <div className="flex-1">
                      <h3 className="font-headline text-xl md:text-2xl font-medium text-on-surface mb-1">
                        {book.title}
                      </h3>
                      <p className="font-label text-xs text-outline tracking-wider uppercase mb-2">
                        {book.author}
                      </p>
                      <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-lg">
                        {book.vibe}
                      </p>
                    </div>
                    <a
                      href={book.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label text-sm text-primary hover:text-[#ffd9a0] tracking-wide shrink-0 self-start mt-1"
                    >
                      Find it &rarr;
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
