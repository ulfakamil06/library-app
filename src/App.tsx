import { useEffect, useState } from 'react'
import { getBooks } from './services/bookService'
import type { Book } from './types/Book'

function App() {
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
    <main>
      <h1>Library Books</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} by {book.author} ({book.available ? 'Available' : 'Borrowed'})
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App