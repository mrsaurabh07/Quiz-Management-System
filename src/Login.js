import { useState } from "react";
import api from "./api";

function Login({ onLogin, onRegister }) {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

// const handleLogin = async () => {
  const handleLogin = async () => {

  if (!email.trim()) {
    alert("Email is required");
    return;
  }

  if (!password.trim()) {
    alert("Password is required");
    return;
  }

try {


  const res = await api.post("/api/auth/login", {
    email,
    password
  });

  const data = res.data;

  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);
  localStorage.setItem("userId", data.userId);
  localStorage.setItem("userName", data.userName);

  onLogin();

} catch (err) {
  console.log(err);
  alert("Login Failed");
}


};

return ( <div className="login-page">

  <div className="login-card">

    <div className="text-center mb-4">
      <h1 className="fw-bold">🎯 Quiz Master</h1>
      <p className="text-muted">
        Test your knowledge and climb the leaderboard
      </p>
    </div>

    <div className="card shadow-lg p-4">

      <h3 className="text-center mb-4">
        Welcome Back
      </h3>

      <input
        className="form-control mb-3"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="form-control mb-3"
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-primary w-100 mb-2"
        onClick={handleLogin}
      >
        Login
      </button>

      <button
        className="btn btn-outline-primary w-100"
        onClick={onRegister}
      >
        Create Account
      </button>

    </div>

  </div>

</div>


);
}

export default Login;
