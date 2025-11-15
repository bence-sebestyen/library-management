import React, { useState, useEffect } from "react";
import ReaderList from "../components/ReaderList";
import readerApi from "../api/readerApi";
import Modal from "../components/Modal";
import ReaderForm from "../components/ReaderForm";
import SearchReaderForm from "../components/SearchReaderForm";

function ReaderPage() {
  const [readers, setReaders] = useState([]);
  const [showForm, setShowForm] = useState(null);

  useEffect(() => {
    async function fetchReaders() {
      try {
        const data = await readerApi.getAll();
        setReaders(data);
      } catch (error) {
        console.error("Failed to fetch readers:", error);
      }
    }
    fetchReaders();
  }, []);

  async function handleDelete(libraryCardNumber) {
    await readerApi.delete(libraryCardNumber);
    setReaders((readers) =>
      readers.filter((r) => r.libraryCardNumber !== libraryCardNumber)
    );
  }

  async function handleUpdate(reader) {
    await readerApi.update(reader);
    setReaders((readers) =>
      readers.map((r) =>
        r.libraryCardNumber === reader.libraryCardNumber ? reader : r
      )
    );
  }

  function handleReaderAdded(newReader) {
    setReaders((prevReaders) => [...prevReaders, newReader]);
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
          <ReaderForm onReaderAdded={handleReaderAdded} />
        </Modal>
      )}

      {showForm === "search" && (
        <Modal isOpen={true} onClose={() => setShowForm(null)}>
          <SearchReaderForm />
        </Modal>
      )}
      <ReaderList
        readers={readers}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </>
  );
}

export default ReaderPage;
