const API_BASE_URL = "http://localhost:8080/api/auth";

export const authApi = {
  login: async (user) => {
    try {
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error("Login failed");
      return await res.text();
    } catch (error) {
      console.log("Login failed: ", error);
      throw error;
    }
  },

  register: async (user) => {
    try {
      const res = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error("Register failed");
      return await res.text();
    } catch (error) {
      console.log("Register failed: ", error);
      throw error;
    }
  },
};

export default authApi;
