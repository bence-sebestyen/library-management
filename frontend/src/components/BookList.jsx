import BookRow from "./BookRow";

function BookList({ books, onDelete, onUpdate }) {
  return (
    <table className="table table-striped text-center">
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
          <BookRow
            key={book.isbn}
            book={book}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </tbody>
    </table>
  );
}

export default BookList;
