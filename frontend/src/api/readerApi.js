const API_BASE_URL = "http://localhost:8080/api/readers";

export const readerApi = {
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
      if (!res.ok) throw new Error("Cannot fetch readers");
      return await res.json();
    } catch (error) {
      console.error("Reader API getAll error:", error);
      throw error;
    }
  },

  getById: async (cardNumber) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/${cardNumber}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Reader not found");
      return await res.json();
    } catch (error) {
      console.error("Reader API getByCardNumber error:", error);
      throw error;
    }
  },

  create: async (reader) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(reader),
      });
      if (!res.ok) throw new Error("Create reader failed");
      return await res.json();
    } catch (error) {
      console.error("Reader API create error:", error);
      throw error;
    }
  },

  delete: async (libraryCardNumber) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/${libraryCardNumber}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.log("Delete reader failed: ", error);
    }
  },

  update: async (reader) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(reader),
      });
      if (!res.ok) throw new Error("Update reader failed");
      return await res.json();
    } catch (error) {
      console.log("Update reader failed: ", error);
      throw error;
    }
  },
};

export default readerApi;
