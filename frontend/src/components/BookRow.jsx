import { useState } from "react";
import Modal from "./Modal";
import bookApi from "../api/bookApi";
import BookPage from "../pages/BookPage";

function BookRow({ book, onDelete }) {
  const [mouseEnter, setMouseEnter] = useState(false);
  const [buttonPressed, setButtonPressed] = useState(null);

  return (
    <tr
      onMouseEnter={() => setMouseEnter(true)}
      onMouseLeave={() => setMouseEnter(false)}
    >
      <td className="col-md-3">{book.isbn}</td>
      <td className="col-md-3">{book.title}</td>
      <td className="col-md-2">{book.author}</td>
      <td className="col-md-2">{book.genre}</td>
      <td className="border col-md-2">
        {mouseEnter && (
          <div className="d-flex justify-content-center align-items-center gap-4">
            <button
              className="btn btn-outline-warning"
              onClick={() => setButtonPressed("update")}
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
                  <h3>Are you sure?</h3>
                  <button
                    className="btn btn-outline-danger mt-3"
                    onClick={() => onDelete(book.isbn)}
                  >
                    Delete
                  </button>
                </div>
              </Modal>
            )}
          </div>
        )}
      </td>
    </tr>
  );
}

export default BookRow;
