import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "../../App.css";

function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `http://localhost:4000/user/reset-password/${token}`,
        { password }
      );
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error resetting password");
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Reset Password</h2>

      <form onSubmit={handleReset}>
        <input
          type="password"
          className="auth-input"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="auth-button">
          Reset Password
        </button>
      </form>

      {message && <p className="auth-message">{message}</p>}
    </div>
  );
}

export default ResetPassword;
