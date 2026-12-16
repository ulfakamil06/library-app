import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useBookStore } from "../store/useBookStore";

function BookDetailsPage() {
  const { id } = useParams();
  const books = useBookStore((state) => state.books);
  const loading = useBookStore((state) => state.loading);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const book = books.find((b) => b.id === Number(id));

  if (loading) return <p>Loading book...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (!book) {
    return (
      <section>
        <h1>Book not found</h1>
        <Link to="/books">Back to all books</Link>
      </section>
    );
  }

  return (
    <article className="book-detail">
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>Genre: {book.genre}</p>
      <p>Year: {book.year}</p>
      <p>
        Status:{" "}
        <span className={`badge ${book.available ? "available" : "borrowed"}`}>
          {book.available ? "Available" : "Borrowed"}
        </span>
      </p>
      <Link to="/books" className="button-link">
        Back to all books
      </Link>
    </article>
  );
}

export default BookDetailsPage;
