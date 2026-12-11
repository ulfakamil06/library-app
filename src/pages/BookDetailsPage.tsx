import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBookById } from '../services/bookService'
import type { Book } from '../types/Book'

function BookDetailsPage() {
  const { id } = useParams()
  const [book, setBook] = useState<Book | undefined>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getBookById(Number(id))
      .then(setBook)
      .catch(() => setError('Could not load this book. Please try again.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Loading book...</p>
  if (error) return <p role="alert">{error}</p>
  if (!book) {
    return (
      <section>
        <h1>Book not found</h1>
        <Link to="/books">Back to all books</Link>
      </section>
    )
  }

  return (
    <article className="book-detail">
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>Genre: {book.genre}</p>
      <p>Year: {book.year}</p>
      <p>
        Status:{' '}
        <span className={`badge ${book.available ? 'available' : 'borrowed'}`}>
          {book.available ? 'Available' : 'Borrowed'}
        </span>
      </p>
      <Link to="/books" className="button-link">
        Back to all books
      </Link>
    </article>
  )
}
export default BookDetailsPage