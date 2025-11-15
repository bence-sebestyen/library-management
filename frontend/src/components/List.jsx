import Row from "./Row";

function List({ items, columns, id, formFields, onDelete, onUpdate }) {
  return (
    <table className="table table-striped text-center">
      <thead>
        <tr>
          {columns.map((column, index) => (
            <th key={index}>{column}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <Row
            key={item[id] || index}
            item={item}
            columns={columns}
            id={id}
            formFields={formFields}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </tbody>
    </table>
  );
}

export default List;
