import React, { useState } from "react";
import axios from "axios";
import "./login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      // 🔥 Store user + token (VERY IMPORTANT)
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      alert("Login Successful ✅");

      // Redirect to chat
      window.location.href = "/chat";
    } catch (error) {
      console.error("Login Error:", error);
      alert("Login Failed ❌");
    }
  };

  return (
    <div className="login-container">
  <div className="login-box">

    {/* Left Design Panel */}
    <div className="login-left">
      <h1>Chat App</h1>
      <p>Connect. Chat. Collaborate.</p>
      <div className="chat-icon">💬</div>
    </div>

    {/* Right Form Panel */}
    <div className="login-right">
      <h2 className="login-title">Log In</h2>

      <form onSubmit={handleLogin} className="login-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>

      <p className="register-text">
        Don’t have an account?{" "}
        <span onClick={() => navigate("/signup")}>
          Register
        </span>
      </p>
    </div>

  </div>
</div>
  );
};

export default Login;