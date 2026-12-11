import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBooks } from '../services/bookService'
import type { Book } from '../types/Book'

function BookListPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch(() => setError('Could not load books. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading books...</p>
  if (error) return <p role="alert">{error}</p>
  if (books.length === 0) return <p>No books found.</p>

  return (
    <section>
      <h1>Library Books</h1>
      <ul className="book-grid">
        {books.map((book) => (
          <li key={book.id} className="book-card">
            <h2>
              <Link to={`/books/${book.id}`}>{book.title}</Link>
            </h2>
            <p>{book.author}</p>
            <span className={`badge ${book.available ? 'available' : 'borrowed'}`}>
              {book.available ? 'Available' : 'Borrowed'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default BookListPage