import { useState } from "react";

function CreateForm({ onItemAdded, api, formFields, columns }) {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let dataToSend = form;

      if (form.hasOwnProperty("book") && form.hasOwnProperty("reader")) {
        dataToSend = {
          isbn: form.book,
          libraryCardNumber: form.reader,
        };
      }

      const newItem = await api.create(dataToSend);
      onItemAdded(newItem);
      setForm(() => {
        const initial = {};
        for (const field of formFields) {
          initial[field] = "";
        }
        return initial;
      });
    } catch (error) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="container">
      <form
        onSubmit={handleSubmit}
        className="form-control border-0 gap-3 mt-4 d-flex flex-column"
      >
        {formFields
          .filter(
            (field) =>
              !["created", "updated", "loanDate", "dueDate", "id"].includes(
                field
              )
          )
          .map((field, index) => (
            <input
              key={field}
              className="form-control"
              name={field}
              value={form[field]}
              onChange={handleChange}
              placeholder={
                field === "book"
                  ? "Book ISBN"
                  : field === "reader"
                  ? "Library Card Number"
                  : columns[index]
              }
              required
            />
          ))}

        <button className="btn btn-primary" type="submit">
          Add
        </button>
      </form>
    </div>
  );
}

export default CreateForm;
