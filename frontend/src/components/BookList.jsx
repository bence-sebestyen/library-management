import BookRow from "./BookRow";

function BookList({ books }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>ISBN</th>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <BookRow key={book.isbn} book={book} />
        ))}
      </tbody>
    </table>
  );
}

export default BookList;
