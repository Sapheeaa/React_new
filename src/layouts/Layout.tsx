import { Outlet, NavLink } from 'react-router-dom';

function Layout() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-logo">Character Catalog</div>
        <nav className="app-nav">
          <NavLink to="/characters">Characters</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
