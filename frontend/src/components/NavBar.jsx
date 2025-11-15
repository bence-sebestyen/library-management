import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg bg-primary px-4 nav-underline me-2">
      <NavLink className="navbar-brand text-light" to="/">
        <a>
          <img
            src="/library-title-logo.svg"
            alt="Library Logo"
            width="30"
            height="30"
            className="d-inline-block align-top me-3"
          />
        </a>
        Library Management
      </NavLink>
      <div className="navbar-nav ms-3 mt-1 mb-1 gap-4">
        <NavLink className="nav-link text-light" to="/books">
          Books
        </NavLink>
        <NavLink className="nav-link text-light" to="/readers">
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
