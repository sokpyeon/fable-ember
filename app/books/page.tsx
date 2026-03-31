import { booksByCategory } from "@/lib/data";

export const metadata = {
  title: "Books — Fable & Ember",
};

export default function BooksPage() {
  return (
    <>
      <div className="page-header">
        <h1 style={{ fontFamily: "var(--font-cormorant)" }}>The Shelves</h1>
        <p>Curated reads for every kind of reader soul.</p>
      </div>

      <section className="section" style={{ paddingTop: "1rem" }}>
        {booksByCategory.map((cat) => (
          <div key={cat.category} className="book-category">
            <h3 style={{ fontFamily: "var(--font-cormorant)" }}>{cat.category}</h3>
            <div className="book-list">
              {cat.books.map((book) => (
                <div key={book.title} className="book-item">
                  <div>
                    <h4 style={{ fontFamily: "var(--font-cormorant)" }}>{book.title}</h4>
                    <p className="author">{book.author}</p>
                    <p className="vibe">{book.vibe}</p>
                  </div>
                  <a
                    href={book.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="find-link"
                  >
                    Find it &rarr;
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
