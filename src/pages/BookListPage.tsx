import { useEffect } from "react";
import BookCard from "../components/BookCard";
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
          <BookCard key={book.id} book={book} />
        ))}
      </ul>
    </section>
  );
}

export default BookListPage;
