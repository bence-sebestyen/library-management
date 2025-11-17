import { useState } from "react";
import authApi from "../api/authApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const token = await authApi.login(formData);
      localStorage.setItem("token", token);
      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error("Invalid username or password");
    }
  }

  return (
    <form
      className="border-0 d-flex justify-content-center align-items-center vh-100 bg-primary"
      onSubmit={handleSubmit}
    >
      <div className="d-flex justify-content-center align-items-center flex-column gap-3 rounded p-5 shadow-lg w-25 h-50 mx-auto bg-light">
        <h1 className="mb-4">Sign in</h1>
        <input
          name="username"
          type="text"
          placeholder="Username"
          className="form-control w-100"
          onChange={handleChange}
          value={formData.username}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="form-control w-100"
          onChange={handleChange}
          value={formData.password}
          required
        />
        <button type="submit" className="btn btn-primary w-100 mb-2">
          Login
        </button>
        <label>
          Don't have an account yet? <a href="/register">Sign up</a>
        </label>
      </div>
    </form>
  );
}

export default LoginPage;
