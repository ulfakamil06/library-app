import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/books" end>
            Books
          </NavLink>
          <NavLink to="/books/new">Add book</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>Library Book Lending</p>
      </footer>
    </>
  );
}

export default Layout;
