import React, { useState, useEffect } from "react";
import List from "../components/List";
import Modal from "../components/Modal";
import CreateForm from "../components/CreateForm";
import SearchForm from "../components/SearchForm";

function EntityPage({ api, id, columns }) {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(null);
  const [formFields, setFormFields] = useState([]);

  useEffect(() => {
    async function fetchItems() {
      try {
        const data = await api.getAll();
        setItems(data);

        if (data.length > 0) {
          setFormFields(Object.keys(data[0]));
        }
      } catch (error) {
        console.error("Failed to fetch items:", error);
      }
    }
    fetchItems();
  }, [api]);

  async function handleDelete(itemId) {
    await api.delete(itemId);
    setItems((items) => items.filter((i) => i[id] !== itemId));
  }

  async function handleUpdate(item) {
    const updated = await api.update(item);
    setItems((items) =>
      items.map((i) => (i[id] === updated[id] ? updated : i))
    );
  }

  function handleAdded(newItem) {
    setItems((prevItems) => [...prevItems, newItem]);
  }

  return (
    <>
      <div className="d-flex justify-content-center align-items-center w-100 gap-5 mt-3 mb-3">
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowForm("add")}
        >
          Add
        </button>
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowForm("search")}
        >
          Search
        </button>
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowForm("filter")}
        >
          Filter
        </button>
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowForm("sort")}
        >
          Sort
        </button>
      </div>

      {showForm === "add" && (
        <Modal isOpen={true} onClose={() => setShowForm(null)}>
          <CreateForm
            onItemAdded={handleAdded}
            api={api}
            formFields={formFields}
            columns={columns}
          />
        </Modal>
      )}

      {showForm === "search" && (
        <Modal isOpen={true} onClose={() => setShowForm(null)}>
          <SearchForm
            api={api}
            id={id}
            formFields={formFields}
            columns={columns}
          />
        </Modal>
      )}
      <List
        items={items}
        columns={columns}
        formFields={formFields}
        id={id}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </>
  );
}

export default EntityPage;
