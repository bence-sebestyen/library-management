import { useState } from "react";
import Modal from "./Modal";
import bookApi from "../api/bookApi";
import BookPage from "../pages/BookPage";

function BookRow({ book, onDelete, onUpdate }) {
  const [mouseEnter, setMouseEnter] = useState(false);
  const [buttonPressed, setButtonPressed] = useState(null);
  const [form, setForm] = useState({
    isbn: "",
    title: "",
    author: "",
    genre: "",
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
      <td className="col-md-3">{book.isbn}</td>
      <td className="col-md-3">{book.title}</td>
      <td className="col-md-2">{book.author}</td>
      <td className="col-md-2">{book.genre}</td>
      <td className="col-md-2">
        {mouseEnter && (
          <div className="d-flex justify-content-center align-items-center gap-4">
            <button
              className="btn btn-outline-warning"
              onClick={() => {
                setButtonPressed("update");
                setForm(book);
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
                      onDelete(book.isbn);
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
                      ISBN
                      <input
                        className="form-control"
                        name="isbn"
                        placeholder="ISBN"
                        value={form.isbn}
                        onChange={handleChange}
                        required
                      />
                    </label>
                    <label>
                      {" "}
                      Title
                      <input
                        className="form-control"
                        name="title"
                        placeholder="Title"
                        value={form.title}
                        onChange={handleChange}
                        required
                      />
                    </label>
                    <label>
                      {" "}
                      Author
                      <input
                        className="form-control"
                        name="author"
                        placeholder="Author"
                        value={form.author}
                        onChange={handleChange}
                        required
                      />
                    </label>
                    <label>
                      {" "}
                      Genre
                      <input
                        className="form-control"
                        name="genre"
                        placeholder="Genre"
                        value={form.genre}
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

export default BookRow;
