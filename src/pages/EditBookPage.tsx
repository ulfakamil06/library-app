import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import BookForm from "../components/BookForm";
import type { BookFormValues } from "../components/BookForm";
import { useBookStore } from "../store/useBookStore";

function EditBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const books = useBookStore((state) => state.books);
  const loading = useBookStore((state) => state.loading);
  const error = useBookStore((state) => state.error);
  const fetchBooks = useBookStore((state) => state.fetchBooks);
  const editBook = useBookStore((state) => state.editBook);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const book = books.find((b) => b.id === Number(id));

  async function handleEdit(values: BookFormValues) {
    if (!book) return;
    await editBook({ ...values, id: book.id });
    navigate(`/books/${book.id}`);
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
    <section>
      <h1>Edit "{book.title}"</h1>
      <BookForm
        initialValues={{
          title: book.title,
          author: book.author,
          genre: book.genre,
          year: book.year,
          available: book.available,
        }}
        submitLabel="Save changes"
        onSubmit={handleEdit}
      />
    </section>
  );
}

export default EditBookPage;
