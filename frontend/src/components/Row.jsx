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
            {item[field]}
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
                  setForm(item);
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
              const { created, updated, ...cleanForm } = form;
              onUpdate(cleanForm);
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
                    placeholder={columns[index]}
                    value={form[field]}
                    onChange={handleChange}
                    required
                    readOnly={["created", "updated"].includes(field)}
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
