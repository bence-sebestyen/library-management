import BookList from "../components/BookList";

const books = [
  {
    isbn: "978-3-16-148410-0",
    title: "Book One",
    author: "Author A",
    genre: "Fiction",
  },
  {
    isbn: "978-1-23-456789-7",
    title: "Book Two",
    author: "Author B",
    genre: "Non-Fiction",
  },
  {
    isbn: "978-0-12-345678-9",
    title: "Book Three",
    author: "Author C",
    genre: "Science",
  },
];

function BookPage() {
  return (
    <>
      <h1>Books</h1>
      <BookList books={books} />
      );
    </>
  );
}

export default BookPage;
