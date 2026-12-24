import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useBookStore } from "../store/useBookStore";
import { useAuthStore } from "../store/useAuthStore";

function BookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const books = useBookStore((state) => state.books);
  const loading = useBookStore((state) => state.loading);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);
  const removeBook = useBookStore((state) => state.removeBook);
  const token = useAuthStore((state) => state.token);

  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const book = books.find((b) => b.id === Number(id));

  async function handleDelete() {
    if (!book) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await removeBook(book.id);
      navigate("/books");
    } catch {
      setDeleteError("Could not delete this book. Please try again.");
      setDeleting(false);
    }
  }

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

      <div className="actions">
        <Link to="/books" className="button-link">
          Back to all books
        </Link>
        {token && (
          <>
            <Link to={`/books/${book.id}/edit`} className="button-link">
              Edit book
            </Link>
            {!confirming && (
              <button
                type="button"
                className="button danger"
                onClick={() => setConfirming(true)}
              >
                Delete book
              </button>
            )}
          </>
        )}
      </div>

      {confirming && (
        <div
          className="confirm-box"
          role="alertdialog"
          aria-labelledby="confirm-text"
        >
          <p id="confirm-text">
            Are you sure you want to delete "{book.title}"?
          </p>
          <div className="actions">
            <button
              type="button"
              className="button danger"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Yes, delete"}
            </button>
            <button
              type="button"
              className="button secondary"
              onClick={() => setConfirming(false)}
              disabled={deleting}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {deleteError && <p role="alert">{deleteError}</p>}
    </article>
  );
}

export default BookDetailsPage;
