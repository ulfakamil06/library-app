import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useBookStore } from "../store/useBookStore";

function BookListPage() {
  const books = useBookStore((state) => state.books);
  const loading = useBookStore((state) => state.loading);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <section>
      <h1>Library Books</h1>
      <p className="notice" role="note">
        Changes you make (add, edit or delete) are kept only until you refresh
        or close the page.
      </p>
      <ul className="book-grid">
        {books.map((book) => (
          <li key={book.id} className="book-card">
            <h2>
              <Link to={`/books/${book.id}`}>{book.title}</Link>
            </h2>
            <p>{book.author}</p>
            <span
              className={`badge ${book.available ? "available" : "borrowed"}`}
            >
              {book.available ? "Available" : "Borrowed"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default BookListPage;
