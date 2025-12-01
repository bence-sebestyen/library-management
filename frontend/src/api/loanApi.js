const API_BASE_URL = "http://localhost:8080/api/loans";

export const loanApi = {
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
      if (!res.ok) throw new Error("Cannot fetch loans");
      return await res.json();
    } catch (error) {
      console.error("Loan API getAll error:", error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Loan not found");
      return await res.json();
    } catch (error) {
      console.error("Loan API getById error:", error);
      throw error;
    }
  },

  create: async (loan) => {
    try {
      const token = localStorage.getItem("token");
      const isbn = loan.isbn;
      const libraryCardNumber = loan.libraryCardNumber;
      const res = await fetch(`${API_BASE_URL}/${isbn}/${libraryCardNumber}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Create loan failed");
      return await res.json();
    } catch (error) {
      console.error("Loan API create error:", error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.log("Delete loan failed: ", error);
    }
  },

  update: async (loan) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(loan),
      });
      if (!res.ok) throw new Error("Update loan failed");
      return await res.json();
    } catch (error) {
      console.log("Update loan failed: ", error);
      throw error;
    }
  },
};

export default loanApi;
