const API_BASE_URL = "http://localhost:8080/api/readers";

export const readerApi = {
  getAll: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}`);
      if (!res.ok) throw new Error("Cannot fetch readers");
      return await res.json();
    } catch (error) {
      console.error("Reader API getAll error:", error);
      throw error;
    }
  },

  getByCardNumber: async (cardNumber) => {
    try {
      const res = await fetch(`${API_BASE_URL}/${isbn}`);
      if (!res.ok) throw new Error("Reader not found");
      return await res.json();
    } catch (error) {
      console.error("Reader API getByCardNumber error:", error);
      throw error;
    }
  },
};

export default readerApi;
