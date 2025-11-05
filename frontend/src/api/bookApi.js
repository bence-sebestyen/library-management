const API_BASE_URL = "http://localhost:8080/api/books";

export const bookApi = {
  getAll: async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Cannot fetch books");
      return await res.json();
    } catch (error) {
      console.error("Book API getAll error:", error);
      throw error;
    }
  },

  getByIsbn: async (isbn) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/${isbn}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Book not found");
      return await res.json();
    } catch (error) {
      console.error("Book API getByIsbn error:", error);
      throw error;
    }
  },

  create: async (book) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(book),
      });
      if (!res.ok) throw new Error("Create book failed");
      return await res.json();
    } catch (error) {
      console.error("Book API create error:", error);
      throw error;
    }
  },

  delete: async (isbn) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/${isbn}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.log("Delete book failed: ", error);
    }
  },

  update: async (book) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(book),
      });
      if (!res.ok) throw new Error("Update book failed");
      return await res.json();
    } catch (error) {
      console.log("Update book failed: ", error);
      throw error;
    }
  },
};

export default bookApi;
