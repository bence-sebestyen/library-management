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

  getByCardNumber: async (cardNumber) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/${isbn}`, {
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
};

export default readerApi;
