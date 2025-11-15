import { useState } from "react";

function SearchForm({ api, id, formFields, columns }) {
  const [searchId, setSearchId] = useState(null);
  const [itemFound, setItemFound] = useState(null);
  const [itemNotFound, setItemNotFound] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    try {
      const res = await api.getById(searchId);
      setItemFound(res);
    } catch (error) {
      setItemNotFound(true);
      console.log("Search failed: ", error);
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center h-100 ">
      {!itemNotFound && !itemFound && (
        <form
          className="form-control border-0 mt-4 d-flex flex-column justify-content-center align-items-center"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            className="form-control mt-3 mb-4"
            placeholder={columns[0]}
            required
            onChange={(e) => setSearchId(e.target.value)}
          />
          <button className="btn btn-primary w-100" type="submit">
            Search
          </button>
        </form>
      )}

      {itemFound && (
        <div className="container d-flex justify-content-center align-items-center flex-column gap-3">
          {formFields.map((field, index) => (
            <label key={field}>
              {columns[index]}: {itemFound[field]}
            </label>
          ))}
        </div>
      )}

      {itemNotFound && (
        <div className="container d-flex justify-content-center align-items-center flex-column gap-3">
          <label className="fs-4">Item not found</label>
        </div>
      )}
    </div>
  );
}

export default SearchForm;
