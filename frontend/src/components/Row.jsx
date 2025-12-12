import { useState } from "react";
import Modal from "./Modal";

function Row({ item, formFields, id, columns, onDelete, onUpdate }) {
  const [mouseEnter, setMouseEnter] = useState(false);
  const [buttonPressed, setButtonPressed] = useState(null);
  const [form, setForm] = useState(() => {
    const initial = {};
    for (const field of formFields) {
      initial[field] = "";
    }
    return initial;
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <tr
        onMouseEnter={() => setMouseEnter(true)}
        onMouseLeave={() => setMouseEnter(false)}
      >
        {formFields.map((field) => (
          <td key={field} className={field}>
            {item[field] && typeof item[field] === "object"
              ? item[field].isbn || item[field].libraryCardNumber
              : item[field]}
          </td>
        ))}
        <td>
          {mouseEnter && (
            <div className="d-flex justify-content-center align-items-center gap-3">
              <button
                className="btn btn-warning me-1 rounded-5"
                style={{ fontSize: "1rem" }}
                onClick={() => {
                  setButtonPressed("update");
                  const updatedForm = { ...item };
                  if (item.book && typeof item.book === "object") {
                    updatedForm.book = item.book.isbn;
                  }

                  if (item.reader && typeof item.reader === "object") {
                    updatedForm.reader = item.reader.libraryCardNumber;
                  }
                  setForm(updatedForm);
                }}
              >
                <i className="bi bi-pencil-square"></i>
              </button>
              <button
                className="btn btn-danger ms-1 rounded-5"
                style={{ fontSize: "1rem" }}
                onClick={() => setButtonPressed("delete")}
              >
                <i className="bi bi-x-circle"></i>
              </button>
            </div>
          )}
        </td>
      </tr>

      {buttonPressed === "delete" && (
        <Modal isOpen={true} onClose={() => setButtonPressed(null)}>
          <div className="container">
            <h3 className="mt-5 text-center">Are you sure?</h3>
            <button
              className="btn btn-danger mt-5 mb-3 w-100"
              onClick={() => {
                onDelete(item[id]);
                setButtonPressed(null);
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}

      {buttonPressed === "update" && (
        <Modal isOpen={true} onClose={() => setButtonPressed(null)}>
          <form
            className="form-control border-0"
            onSubmit={(e) => {
              e.preventDefault();
              const { created, updated, loanDate, dueDate, ...cleanForm } =
                form;
              let finalData = cleanForm;

              if (
                cleanForm.book &&
                cleanForm.reader &&
                typeof cleanForm.book === "string"
              ) {
                finalData = {
                  ...cleanForm,
                  book: { isbn: cleanForm.book },
                  reader: { libraryCardNumber: cleanForm.reader },
                };
              }

              onUpdate(finalData);
              setButtonPressed(null);
            }}
          >
            <div className="container d-flex flex-column gap-3">
              {formFields.map((field, index) => (
                <label key={field}>
                  {columns[index]}
                  <input
                    className="form-control"
                    name={field}
                    placeholder={
                      field === "book" || field === "reader"
                        ? "Book ISBN"
                        : columns[index]
                    }
                    value={form[field]}
                    onChange={handleChange}
                    required
                    readOnly={[
                      "created",
                      "updated",
                      "id",
                      "loanDate",
                      "dueDate",
                    ].includes(field)}
                  />
                </label>
              ))}

              <button className="btn btn-warning mt-3" type="submit">
                Update
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}

export default Row;
