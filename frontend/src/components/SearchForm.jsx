import { useState } from "react";
import bookApi from "../api/bookApi";

function SearchForm() {
  const [searchIsbn, setSearchIsbn] = useState(null);
  const [bookFound, setBookFound] = useState(null);
  const [bookNotFound, setBookNotFound] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    try {
      const res = await bookApi.getByIsbn(searchIsbn);
      setBookFound(res);
    } catch (error) {
      setBookNotFound(true);
      console.log("Search book failed: ", error);
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center h-100 ">
      {!bookNotFound && !bookFound && (
        <form
          className="form-control border-0 mt-4 d-flex flex-column justify-content-center align-items-center"
          onSubmit={handleSearch}
        >
          <label>
            Enter the ISBN of the book to search for
            <input
              type="text"
              className="form-control mt-3 mb-4"
              placeholder="ISBN"
              required
              onChange={(e) => setSearchIsbn(e.target.value)}
            ></input>
            <button className="btn btn-primary w-100" type="submit">
              Search
            </button>
          </label>
        </form>
      )}

      {bookFound && (
        <div className="container d-flex justify-content-center align-items-center flex-column gap-3">
          <label>ISBN: {bookFound.isbn}</label>
          <label>Title: {bookFound.title}</label>
          <label>Author: {bookFound.author}</label>
          <label>Genre: {bookFound.genre}</label>
        </div>
      )}

      {bookNotFound && (
        <div className="container d-flex justify-content-center align-items-center flex-column gap-3">
          <label className="fs-4">Book not found</label>
        </div>
      )}
    </div>
  );
}

export default SearchForm;
