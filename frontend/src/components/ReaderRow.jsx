function ReaderRow({ reader }) {
  return (
    <tr>
      <td>{reader.libraryCardNumber}</td>
      <td>{reader.name}</td>
      <td>{reader.email}</td>
      <td>{reader.created}</td>
      <td>{reader.updated}</td>
    </tr>
  );
}

export default ReaderRow;
