import React, { useState } from "react";
import API from "../../api.js";     // ✅ use your API instance
import "../../App.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Send request to Render backend (NO localhost)
      const res = await API.post("/user/forgot-password", { email });

      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error sending email");
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Forgot Password</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          className="auth-input"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit" className="auth-button">
          Send Reset Link
        </button>
      </form>

      {message && <p className="auth-message">{message}</p>}
    </div>
  );
}

export default ForgotPassword;
