function BookRow({ book }) {
  return (
    <tr>
      <td>{book.isbn}</td>
      <td>{book.title}</td>
      <td>{book.author}</td>
      <td>{book.genre}</td>
    </tr>
  );
}

export default BookRow;
