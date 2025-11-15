import { useState } from "react";
import readerApi from "../api/readerApi";

function SearchReaderForm() {
  const [searchLibCardNum, setSearchLibCardNum] = useState(null);
  const [readerFound, setReaderFound] = useState(null);
  const [readerNotFound, setReaderNotFound] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    try {
      const res = await readerApi.getByCardNumber(searchLibCardNum);
      setReaderFound(res);
    } catch (error) {
      setReaderNotFound(true);
      console.log("Search reader failed: ", error);
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center h-100 ">
      {!readerNotFound && !readerFound && (
        <form
          className="form-control border-0 mt-4 d-flex flex-column justify-content-center align-items-center"
          onSubmit={handleSearch}
        >
          <label>
            Enter the Library Card Number of the reader to search for
            <input
              type="text"
              className="form-control mt-3 mb-4"
              placeholder="Library Card Number"
              required
              onChange={(e) => setSearchLibCardNum(e.target.value)}
            ></input>
            <button className="btn btn-primary w-100" type="submit">
              Search
            </button>
          </label>
        </form>
      )}

      {readerFound && (
        <div className="container d-flex justify-content-center align-items-center flex-column gap-3">
          <label>Library Card Number: {readerFound.libraryCardNumber}</label>
          <label>Name: {readerFound.name}</label>
          <label>E-mail: {readerFound.email}</label>
          <label>Created: {readerFound.created}</label>
          <label>Updated: {readerFound.updated}</label>
        </div>
      )}

      {readerNotFound && (
        <div className="container d-flex justify-content-center align-items-center flex-column gap-3">
          <label className="fs-4">Reader not found</label>
        </div>
      )}
    </div>
  );
}

export default SearchReaderForm;
