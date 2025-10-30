import React, { useState, useEffect, use } from "react";
import BookList from "../components/BookList";
import bookApi from "../api/bookApi";
import BookForm from "../components/BookForm";
import "../App.css";

function BookPage() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await bookApi.getAll();
        setBooks(data);
      } catch (error) {
        console.error("Failed to fetch books:", error);
      }
    }
    fetchBooks();
  }, []);

  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <div className="d-flex justify-content-center align-items-center w-100 gap-5 mt-3 mb-3">
        <button
          class="btn btn-outline-primary"
          onClick={() => setShowForm(true)}
        >
          Add
        </button>
        <button
          class="btn btn-outline-primary"
          onClick={() => setShowForm(true)}
        >
          Search
        </button>
        <button
          class="btn btn-outline-primary"
          onClick={() => setShowForm(true)}
        >
          Filter
        </button>
        <button
          class="btn btn-outline-primary"
          onClick={() => setShowForm(true)}
        >
          Sort
        </button>
      </div>

      {showForm && (
        <div className="overlay">
          <div className="popup">
            <button
              className="btn btn-close"
              onClick={() => setShowForm(false)}
            ></button>
            <BookForm />
          </div>
        </div>
      )}

      <BookList books={books} />
    </>
  );
}

export default BookPage;
