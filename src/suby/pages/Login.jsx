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
    // ✅ Remove any old token first
    localStorage.removeItem('token');

    const res = await API.post('/user/login', { email, password });

    // ✅ Store the new token
    localStorage.setItem('token', res.data.token);

    alert('Login successful!');
    navigate('/'); // replace '/' with your landing page
  } catch (err) {
    alert(err.response?.data?.error || 'Invalid email or password');
  }
}
 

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
}

export default Login;
