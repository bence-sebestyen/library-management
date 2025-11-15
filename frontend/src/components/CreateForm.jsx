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
      const newItem = await api.create(form);
      onItemAdded(newItem);
      setForm(() => {
        const initial = {};
        for (const field of formFields) {
          initial[field] = "";
        }
        return initial;
      });
    } catch (error) {
      console.error("Create item failed:", error);
    }
  };

  return (
    <div className="container">
      <form
        onSubmit={handleSubmit}
        className="form-control border-0 gap-3 mt-4 d-flex flex-column"
      >
        {formFields
          .filter((field) => !["created", "updated"].includes(field))
          .map((field, index) => (
            <input
              key={field}
              className="form-control"
              name={field}
              value={form[field]}
              onChange={handleChange}
              placeholder={columns[index]}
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
