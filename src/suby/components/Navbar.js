import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const token = localStorage.getItem('token');
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  }

  return (
    <nav style={{ padding: '10px', background: '#f5f5f5' }}>
      <Link to="/">Home</Link> |{' '}
      <Link to="/cart">Cart</Link> |{' '}
      {token ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <>
          <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
