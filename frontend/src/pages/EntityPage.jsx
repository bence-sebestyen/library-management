import React, { useState, useEffect } from "react";
import List from "../components/List";
import Modal from "../components/Modal";
import CreateForm from "../components/CreateForm";
import SearchForm from "../components/SearchForm";
import toast, { Toaster } from "react-hot-toast";

function EntityPage({ type, api, id, columns }) {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(null);
  const [formFields, setFormFields] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({
    field: null,
    direction: "asc",
  });

  useEffect(() => {
    async function fetchItems() {
      try {
        setIsLoading(true);
        const data = await api.getAll();
        setItems(data);

        if (data.length > 0) {
          setFormFields(Object.keys(data[0]));
        }
      } catch (error) {
        console.error("Failed to fetch items:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchItems();
  }, [api]);

  async function handleDelete(itemId) {
    await api.delete(itemId);
    setItems((items) => items.filter((i) => i[id] !== itemId));
    toast.success(type + " deleted");
  }

  async function handleUpdate(item) {
    try {
      const updated = await api.update(item);
      setItems((items) =>
        items.map((i) => (i[id] === updated[id] ? updated : i))
      );
      toast.success(type + " updated successfully!");
    } catch (error) {
      console.error("Update failed:", error);
      toast.error(type + " update failed.");
    }
  }

  function handleSort(field) {
    const direction = sortConfig.direction === "asc" ? "desc" : "asc";
    setSortConfig({ field, direction });

    const sorted = [...items].sort((a, b) => {
      if (a[field] < b[field]) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (a[field] > b[field]) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });
    setItems(sorted);
    return direction;
  }

  function handleAdded(newItem) {
    setItems((prevItems) => [...prevItems, newItem]);
    setShowForm(null);
    toast.success(type + " added");
  }

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-center align-items-center gap-3 mb-2 ms-3">
        <button
          className="btn btn-primary rounded-pill"
          onClick={() => setShowForm("search")}
        >
          <i className="bi bi-search me-2"></i>
          Search
        </button>

        <button
          className="btn btn-success me-auto me-3"
          style={{ backgroundColor: "#18b30d", border: "none" }}
          onClick={() => setShowForm("add")}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add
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
            type={type}
          />
        </Modal>
      )}

      {!isLoading && (
        <List
          items={items}
          columns={columns}
          formFields={formFields}
          id={id}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
          onSort={handleSort}
        />
      )}
    </div>
  );
}

export default EntityPage;
