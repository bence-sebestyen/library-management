import { useState } from "react";
import bookApi from "../api/bookApi";

function BookForm({ onBookAdded }) {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newBook = await bookApi.create(form);
      onBookAdded(newBook);
      setForm({ isbn: "", title: "", author: "", genre: "" });
    } catch (error) {
      console.error("Create book failed:", error);
    }
  };

  return (
    <div className="container">
      <form
        onSubmit={handleSubmit}
        className="form-control border-0 gap-3 mt-4 d-flex flex-column"
      >
        <input
          className="form-control"
          name="isbn"
          value={form.isbn}
          onChange={handleChange}
          placeholder="ISBN"
          required
        />
        <input
          className="form-control"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          required
        />
        <input
          className="form-control"
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Author"
          required
        />
        <input
          className="form-control"
          name="genre"
          value={form.genre}
          onChange={handleChange}
          placeholder="Genre"
          required
        />
        <button className="btn btn-primary" type="submit">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default BookForm;
