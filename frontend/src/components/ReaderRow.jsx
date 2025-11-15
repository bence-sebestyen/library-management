import { useState } from "react";
import Modal from "./Modal";
import readerApi from "../api/readerApi";
import ReaderPage from "../pages/ReaderPage";

function ReaderRow({ reader, onDelete, onUpdate }) {
  const [mouseEnter, setMouseEnter] = useState(false);
  const [buttonPressed, setButtonPressed] = useState(null);
  const [form, setForm] = useState({
    libraryCardNumber: "",
    name: "",
    email: "",
    created: "",
    updated: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <tr
      onMouseEnter={() => setMouseEnter(true)}
      onMouseLeave={() => setMouseEnter(false)}
    >
      <td className="col-md-2">{reader.libraryCardNumber}</td>
      <td className="col-md-2">{reader.name}</td>
      <td className="col-md-2">{reader.email}</td>
      <td className="col-md-2">{reader.created}</td>
      <td className="col-md-2">{reader.updated}</td>
      <td className="col-md-2">
        {mouseEnter && (
          <div className="d-flex justify-content-center align-items-center gap-4">
            <button
              className="btn btn-outline-warning"
              onClick={() => {
                setButtonPressed("update");
                setForm(reader);
              }}
            >
              Update
            </button>
            <button
              className="btn btn-outline-danger"
              onClick={() => setButtonPressed("delete")}
            >
              Delete
            </button>
            {buttonPressed === "delete" && (
              <Modal isOpen={true} onClose={() => setButtonPressed(null)}>
                <div className="container">
                  <h3 className="mt-5">Are you sure?</h3>
                  <button
                    className="btn btn-danger mt-5 mb-3 w-100"
                    onClick={() => {
                      onDelete(reader.libraryCardNumber);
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
                    onUpdate(form);
                    setButtonPressed(null);
                  }}
                >
                  <div className="container d-flex flex-column gap-3">
                    <label>
                      {" "}
                      Library Card Number
                      <input
                        className="form-control"
                        name="libraryCardNumber"
                        placeholder="Library Card Number"
                        value={form.libraryCardNumber}
                        onChange={handleChange}
                        required
                      />
                    </label>
                    <label>
                      {" "}
                      Name
                      <input
                        className="form-control"
                        name="name"
                        placeholder="Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </label>
                    <label>
                      {" "}
                      E-mail
                      <input
                        className="form-control"
                        name="email"
                        placeholder="E-mail"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </label>

                    <button className="btn btn-warning mt-3" type="submit">
                      Update
                    </button>
                  </div>
                </form>
              </Modal>
            )}
          </div>
        )}
      </td>
    </tr>
  );
}

export default ReaderRow;
