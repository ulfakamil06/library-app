import { Link } from "react-router-dom";
import type { Book } from "../types/Book";
import StatusBadge from "./StatusBadge";

interface BookCardProps {
  book: Book;
}

function BookCard({ book }: BookCardProps) {
  return (
    <li className="book-card">
      <h2>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p>{book.author}</p>
      <StatusBadge available={book.available} />
    </li>
  );
}

export default BookCard;
