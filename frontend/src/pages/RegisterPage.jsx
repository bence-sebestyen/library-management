import { useState } from "react";
import authApi from "../api/authApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function RegisterPage() {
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
      const res = await authApi.register(formData);
      toast.success("Account created successfully!");
      navigate("/login");
    } catch (error) {
      toast.error("Please try again!");
      console.error("Registration error: " + error);
    }
  }

  return (
    <form
      className="border-0 d-flex justify-content-center align-items-center vh-100 bg-primary"
      onSubmit={handleSubmit}
    >
      <div className="d-flex justify-content-center align-items-center flex-column gap-4 rounded p-5 shadow-lg w-25 h-75 mx-auto bg-light">
        <h1 className="mb-4">Sign up</h1>
        <div className="d-flex gap-3">
          <input
            name="firstname"
            type="text"
            placeholder="First name"
            className="form-control w-50"
            onChange={handleChange}
            required
          />
          <input
            name="lastname"
            type="text"
            placeholder="Last name"
            className="form-control w-50"
            onChange={handleChange}
            required
          />
        </div>
        <input
          type="text"
          name="username"
          placeholder="Username"
          className="form-control w-100"
          onChange={handleChange}
          value={formData.username}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="E-mail"
          className="form-control w-100"
          onChange={handleChange}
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
        <button type="submit" className="btn btn-primary w-100 mb-4">
          Sign up
        </button>
        <label>
          Already have an account? <a href="/login">Sign in</a>
        </label>
      </div>
    </form>
  );
}

export default RegisterPage;
