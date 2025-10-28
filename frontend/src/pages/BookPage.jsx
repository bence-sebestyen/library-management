import React, { useState, useEffect } from "react";
import BookList from "../components/BookList";
import bookApi from "../api/bookApi";
import BookForm from "../components/BookForm";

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

  return (
    <>
      <h1>Books</h1>
      <BookForm onBookAdded={(newBook) => setBooks([...books, newBook])} />
      <BookList books={books} />
    </>
  );
}

export default BookPage;
