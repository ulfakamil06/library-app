import { useState } from "react";
import type { Book } from "../types/Book";

export type BookFormValues = Omit<Book, "id">;

type FormErrors = Partial<Record<keyof BookFormValues, string>>;
type TouchedFields = Partial<Record<keyof BookFormValues, boolean>>;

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

export function validateBook(values: BookFormValues): FormErrors {
  const errors: FormErrors = {};
  const currentYear = new Date().getFullYear();

  if (!values.title.trim()) {
    errors.title = "Title is required.";
  } else if (values.title.trim().length > 100) {
    errors.title = "Title must be 100 characters or fewer.";
  }

  if (values.author.trim().length < 2) {
    errors.author = "Author must be at least 2 characters.";
  }

  if (!values.genre.trim()) {
    errors.genre = "Genre is required.";
  }

  if (
    !Number.isInteger(values.year) ||
    values.year < 1450 ||
    values.year > currentYear
  ) {
    errors.year = `Year must be a whole number between 1450 and ${currentYear}.`;
  }

  return errors;
}

function BookForm({
  initialValues = emptyValues,
  submitLabel,
  onSubmit,
}: BookFormProps) {
  const [values, setValues] = useState<BookFormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const errors = validateBook(values);
  const hasErrors = Object.keys(errors).length > 0;

  function markTouched(field: keyof BookFormValues) {
    setTouched({ ...touched, [field]: true });
  }

  function errorFor(field: keyof BookFormValues) {
    return touched[field] ? errors[field] : undefined;
  }

  async function handleSubmit() {
    if (hasErrors) return;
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
        onBlur={() => markTouched("title")}
        aria-invalid={Boolean(errorFor("title"))}
        aria-describedby="title-error"
      />
      {errorFor("title") && (
        <p id="title-error" className="field-error">
          {errorFor("title")}
        </p>
      )}

      <label htmlFor="author">Author</label>
      <input
        id="author"
        type="text"
        value={values.author}
        onChange={(e) => setValues({ ...values, author: e.target.value })}
        onBlur={() => markTouched("author")}
        aria-invalid={Boolean(errorFor("author"))}
        aria-describedby="author-error"
      />
      {errorFor("author") && (
        <p id="author-error" className="field-error">
          {errorFor("author")}
        </p>
      )}

      <label htmlFor="genre">Genre</label>
      <input
        id="genre"
        type="text"
        value={values.genre}
        onChange={(e) => setValues({ ...values, genre: e.target.value })}
        onBlur={() => markTouched("genre")}
        aria-invalid={Boolean(errorFor("genre"))}
        aria-describedby="genre-error"
      />
      {errorFor("genre") && (
        <p id="genre-error" className="field-error">
          {errorFor("genre")}
        </p>
      )}

      <label htmlFor="year">Year</label>
      <input
        id="year"
        type="number"
        value={values.year}
        onChange={(e) => setValues({ ...values, year: Number(e.target.value) })}
        onBlur={() => markTouched("year")}
        aria-invalid={Boolean(errorFor("year"))}
        aria-describedby="year-error"
      />
      {errorFor("year") && (
        <p id="year-error" className="field-error">
          {errorFor("year")}
        </p>
      )}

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

      <button
        type="submit"
        className="button primary"
        disabled={saving || hasErrors}
      >
        {saving ? "Saving..." : submitLabel}
      </button>

      {submitError && <p role="alert">{submitError}</p>}
    </form>
  );
}

export default BookForm;
