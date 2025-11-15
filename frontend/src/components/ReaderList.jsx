import ReaderRow from "./ReaderRow";

function ReaderList({ readers, onDelete, onUpdate }) {
  return (
    <table className="table table-striped text-center">
      <thead>
        <tr>
          <th>Library Card Number</th>
          <th>Name</th>
          <th>E-mail</th>
          <th>Created</th>
          <th>Updated</th>
        </tr>
      </thead>
      <tbody>
        {readers.map((reader) => (
          <ReaderRow
            key={reader.libraryCardNumber}
            reader={reader}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ReaderList;
