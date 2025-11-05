import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3 nav-underline">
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
      <div className="ms-auto me-2">
        <NavLink to="/login">
          <button
            className="btn btn-outline-danger"
            onClick={() => localStorage.clear()}
          >
            Log out
          </button>
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;
