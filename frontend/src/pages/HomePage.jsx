import { useState, useEffect } from "react";
import bookApi from "../api/bookApi";
import readerApi from "../api/readerApi";

function HomePage() {
  const [bookCount, setBookCount] = useState(0);
  const [readerCount, setReaderCount] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const books = await bookApi.getAll();
        const readers = await readerApi.getAll();
        setBookCount(books.length);
        setReaderCount(readers.length);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="d-flex flex-column justify-content-center align-items-center mt-5 rounded-5 shadow border mx-auto w-50">
      <div className="pt-5 text-center">
        <h1 className="mb-4">Welcome to Library Management!</h1>
        <ul className="list-group list-group-flush mb-5">
          <li className="list-group-item">
            Browse and update your <strong>books</strong> collection
          </li>
          <li className="list-group-item">
            Track and manage <strong>readers</strong>
          </li>
          <li className="list-group-item">
            Add new entries, search, filter, and sort your data
          </li>
        </ul>
      </div>
      <div className="d-flex gap-5 mb-5">
        <div className="card text-center shadow-lg rounded-5 p-3">
          <div className="card-body d-flex flex-column align-items-center justify-content-center mx-5">
            <i
              className="bi bi-book mb-3"
              style={{ fontSize: "3rem", color: "#0d6efd" }}
            ></i>
            <h5 className="card-title fw-bold">Books</h5>
            <p className="card-text fs-4 text-secondary number">{bookCount}</p>
          </div>
        </div>
        <div className="card text-center shadow-lg rounded-5 p-3">
          <div className="card-body d-flex flex-column align-items-center justify-content-center mx-5">
            <i
              className="bi bi-person-circle mb-3"
              style={{ fontSize: "3rem", color: "#0d6efd" }}
            ></i>
            <h5 className="card-title fw-bold">Readers</h5>
            <p className="card-text fs-4 text-secondary number">
              {readerCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
