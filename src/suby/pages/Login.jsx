import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Remove old token
      localStorage.removeItem('token');

      const res = await API.post('/user/login', { email, password });

      // Store new token
      // Store new token
      localStorage.setItem('token', res.data.token);

// ✅ Store username from backend response
      localStorage.setItem('username', res.data.user.name);

// (Optional) store userId if needed
      localStorage.setItem('userId', res.data.user.id);
      

      alert('Login successful!');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Invalid email or password');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <br/>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <br/>

        {/* 🔥 Forgot Password Link Added Here */}
        <p
          className="link"
          style={{ color: 'blue', cursor: 'pointer', marginBottom: '10px' }}
          onClick={() => navigate('/forgot-password')}
        >
          Forgot Password?
        </p>

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?{' '}
        <span
          className="link"
          style={{ color: 'orangered', cursor: 'pointer' }}
          onClick={() => navigate('/signup')}
        >
          Sign Up
        </span>
      </p>
    </div>
  );
};

export default Login;
