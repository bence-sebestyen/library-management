import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark px-4 nav-underline me-2">
      <NavLink className="navbar-brand text-light" to="/">
        <img
          src="/library-title-logo.svg"
          alt="Library Logo"
          width="40"
          height="40"
          className="d-inline-block  me-3"
        />
        Library Management
      </NavLink>
      <div className="navbar-nav ms-5 gap-4">
        <NavLink className="nav-link text-light" to="/books">
          Books
        </NavLink>
        <NavLink className="nav-link text-light" to="/readers">
          Readers
        </NavLink>
        <NavLink className="nav-link text-light" to="/loans">
          Loans
        </NavLink>
      </div>
      <div className="ms-auto me-2">
        <NavLink to="/login">
          <button
            className="btn btn-outline-danger"
            onClick={() => localStorage.clear()}
          >
            Log out
            <i className="bi bi-box-arrow-right ms-2"></i>
          </button>
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;
