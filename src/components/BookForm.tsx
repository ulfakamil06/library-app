import { useState } from "react";
import type { Book } from "../types/Book";

export type BookFormValues = Omit<Book, "id">;

interface BookFormProps {
  initialValues?: BookFormValues;
  submitLabel: string;
  onSubmit: (values: BookFormValues) => Promise<void>;
}

const emptyValues: BookFormValues = {
  title: "",
  author: "",
  genre: "",
  year: new Date().getFullYear(),
  available: true,
};

function BookForm({
  initialValues = emptyValues,
  submitLabel,
  onSubmit,
}: BookFormProps) {
  const [values, setValues] = useState<BookFormValues>(initialValues);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  async function handleSubmit() {
    setSaving(true);
    setSubmitError("");
    try {
      await onSubmit(values);
    } catch {
      setSubmitError("Could not save the book. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form
      className="book-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <label htmlFor="title">Title</label>
      <input
        id="title"
        type="text"
        value={values.title}
        onChange={(e) => setValues({ ...values, title: e.target.value })}
      />

      <label htmlFor="author">Author</label>
      <input
        id="author"
        type="text"
        value={values.author}
        onChange={(e) => setValues({ ...values, author: e.target.value })}
      />

      <label htmlFor="genre">Genre</label>
      <input
        id="genre"
        type="text"
        value={values.genre}
        onChange={(e) => setValues({ ...values, genre: e.target.value })}
      />

      <label htmlFor="year">Year</label>
      <input
        id="year"
        type="number"
        value={values.year}
        onChange={(e) => setValues({ ...values, year: Number(e.target.value) })}
      />

      <label className="checkbox">
        <input
          type="checkbox"
          checked={values.available}
          onChange={(e) =>
            setValues({ ...values, available: e.target.checked })
          }
        />
        Available to borrow
      </label>

      <button type="submit" className="button primary" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </button>

      {submitError && <p role="alert">{submitError}</p>}
    </form>
  );
}

export default BookForm;
