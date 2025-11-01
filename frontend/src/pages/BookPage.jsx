import React, { useState, useEffect } from "react";
import BookList from "../components/BookList";
import bookApi from "../api/bookApi";
import BookForm from "../components/BookForm";
import Modal from "../components/Modal";
import "../App.css";
import SearchForm from "../components/SearchForm";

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

  const [showForm, setShowForm] = useState(null);

  async function handleDelete(isbn) {
    await bookApi.delete(isbn);
    setBooks((books) => books.filter((b) => b.isbn !== isbn));
  }

  async function handleUpdate(book) {
    await bookApi.update(book);
    setBooks((books) => books.map((b) => (b.isbn === book.isbn ? book : b)));
  }

  return (
    <>
      <div className="d-flex justify-content-center align-items-center w-100 gap-5 mt-3 mb-3">
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowForm("add")}
        >
          Add
        </button>
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowForm("search")}
        >
          Search
        </button>
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowForm("filter")}
        >
          Filter
        </button>
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowForm("sort")}
        >
          Sort
        </button>
      </div>

      {showForm === "add" && (
        <Modal isOpen={true} onClose={() => setShowForm(null)}>
          <BookForm />
        </Modal>
      )}

      {showForm === "search" && (
        <Modal isOpen={true} onClose={() => setShowForm(null)}>
          <SearchForm />
        </Modal>
      )}

      <BookList books={books} onDelete={handleDelete} onUpdate={handleUpdate} />
    </>
  );
}

export default BookPage;
