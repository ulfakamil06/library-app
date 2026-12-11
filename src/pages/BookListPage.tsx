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
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>{book.title}</Link> by {book.author} (
            {book.available ? 'Available' : 'Borrowed'})
          </li>
        ))}
      </ul>
    </section>
  )
}

export default BookListPage