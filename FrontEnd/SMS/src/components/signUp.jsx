import { useState } from 'react';
import axios from 'axios';

const url = "http://localhost:3000/";

const SignUp = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(`${url}create`, formData);
      onSuccess(response.data);
      setFormData({ username: "", email: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Sign Up</h2>

      <input
        type="text"
        id="username"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
      />
      <br />

      <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit">Sign Up</button>
    </form>
  );
};

export default SignUp;