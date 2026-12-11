import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <section>
      <h1>Welcome to the Library</h1>
      <p>Browse our collection and see which books are available to borrow.</p>
      <Link to="/books">View all books</Link>
    </section>
  )
}

export default HomePage