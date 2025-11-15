import { useState } from "react";
import readerApi from "../api/readerApi";

function ReaderForm({ onReaderAdded }) {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newReader = await readerApi.create(form);
      onReaderAdded(newReader);
      setForm({
        libraryCardNumber: "",
        name: "",
        email: "",
        created: "",
        updated: "",
      });
    } catch (error) {
      console.error("Create reader failed:", error);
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
          name="libraryCardNumber"
          value={form.libraryCardNumber}
          onChange={handleChange}
          placeholder="Library Card Number"
          required
        />
        <input
          className="form-control"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <input
          className="form-control"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="E-mail"
          required
        />

        <button className="btn btn-primary" type="submit">
          Add Reader
        </button>
      </form>
    </div>
  );
}

export default ReaderForm;
