import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name: name.trim(),
          email: email.trim(),
          password: password.trim(),
        }
      );

      alert("Account created successfully ✅");

      // Reset form
      setName("");
      setEmail("");
      setPassword("");

      // Redirect to login
      navigate("/");

    } catch (error) {
      console.error("Signup Error:", error);

      if (error.response && error.response.data) {
        alert(error.response.data.message);
      } else {
        alert("Server not reachable ❌");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">

        {/* LEFT PANEL */}
        <div className="signup-left">
          <h1>Join Chat App</h1>
          <p>Create your account and start chatting</p>
          <div className="chat-icon">💬</div>
        </div>

        {/* RIGHT PANEL */}
        <div className="signup-right">
          <h2 className="signup-title">Sign Up</h2>

          <form onSubmit={handleSignup} className="signup-form">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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

            <button
              type="submit"
              className="signup-btn"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Account"}
            </button>

          </form>

          <p className="login-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/")}>
              Log In
            </span>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Signup;