import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <section className="hero">
      <h1>Welcome to the Library</h1>
      <p>Browse our collection and see which books are available to borrow.</p>
      <Link to="/books" className="button-link">
        View all books
      </Link>
    </section>
  )
}

export default HomePage