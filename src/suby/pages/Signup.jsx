import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
import "../../App.css"

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await API.post('/user/signup', { name, email, password });
      alert('User created successfully! Please login.');
      navigate('/login');
    } catch (err) {
      alert(err.response.data.error);
    }
  }

  return (
    <div className = 'signup-container'>
      <h2>Signup</h2>
      <form onSubmit={handleSignup}>
        <input type="text" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
        <br/>
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <br/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <br/>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default Signup;
