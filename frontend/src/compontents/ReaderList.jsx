import ReaderRow from "./ReaderRow";

function ReaderList({ readers }) {
  return (
    <table className="table table-striped">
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
          <ReaderRow key={reader.cardNumber} reader={reader} />
        ))}
      </tbody>
    </table>
  );
}

export default ReaderList;
