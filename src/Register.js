import { useState } from "react";
import api from "./api";

function Register({ onBack }) {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const register = async () => {
  //   try {

  const register = async () => {

  if (!userName.trim()) {
    alert("Username is required");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    alert("Enter a valid email");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  try {
      await api.post("/api/auth/register", {
        username: userName,
        email,
        password,
      });

      alert("Registration Successful");

      onBack();
    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="login-page">
      <div className="card shadow p-4 login-card">

        <h2 className="text-center mb-4">
          📝 Register
        </h2>

        <input
          className="form-control mb-3"
          placeholder="Username"
          onChange={(e) => setUserName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-success w-100 mb-2"
          onClick={register}
        >
          Register
        </button>

        <button
          className="btn btn-secondary w-100"
          onClick={onBack}
        >
          Back To Login
        </button>

      </div>
    </div>
  );
}

export default Register;