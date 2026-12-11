import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <NavLink to="/">Home</NavLink> 
           <NavLink to="/books">Books</NavLink>     </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>Library Book Lending</p>
      </footer>
    </>
  )
}

export default Layout