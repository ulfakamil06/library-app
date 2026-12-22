import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import type { BookFormValues } from "../components/BookForm";
import { useBookStore } from "../store/useBookStore";

function AddBookPage() {
  const navigate = useNavigate();
  const addBook = useBookStore((state) => state.addBook);
  const fetchBooks = useBookStore((state) => state.fetchBooks);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  async function handleAdd(values: BookFormValues) {
    await addBook(values);
    navigate("/books");
  }

  return (
    <section>
      <h1>Add a new book</h1>
      <BookForm submitLabel="Add book" onSubmit={handleAdd} />
    </section>
  );
}

export default AddBookPage;
