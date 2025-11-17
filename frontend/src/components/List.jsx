import { useState } from "react";
import Row from "./Row";

function List({ items, columns, id, formFields, onDelete, onUpdate, onSort }) {
  const [showSort, setShowSort] = useState({ field: null, direction: null });

  return (
    <div className="card rounded-4 shadow-lg overflow-hidden mb-5">
      <table className="table table-bordered text-center mb-0">
        <thead className="table-dark">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className={formFields[index]}
                onClick={() => {
                  const direction = onSort(formFields[index]);
                  setShowSort({ field: formFields[index], direction });
                }}
              >
                {column}
                {showSort.field === formFields[index] &&
                  (showSort.direction === "asc" ? (
                    <i className="bi bi-sort-alpha-up ms-2"></i>
                  ) : (
                    <i className="bi bi-sort-alpha-down ms-2"></i>
                  ))}
              </th>
            ))}
            <th className="actions">Actions</th>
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
    </div>
  );
}

export default List;
