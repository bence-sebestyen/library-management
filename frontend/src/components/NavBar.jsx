import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <NavLink className="navbar-brand" to="/">
        Library Management
      </NavLink>
      <div className="navbar-nav">
        <NavLink className="nav-link" to="/books">
          Books
        </NavLink>
        <NavLink className="nav-link" to="/readers">
          Readers
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;
