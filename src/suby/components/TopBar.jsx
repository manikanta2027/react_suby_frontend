import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';

const TopBar = ({ setSearchQuery }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem("username");
  const [query, setQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (setSearchQuery) {
      setSearchQuery(value); // Update filterQuery in LandingPage
    }
  };

  const fetchCartCount = async () => {
    if (!token) return;
    
    try {
      const res = await API.get('/cart');
      const totalItems = (res.data.products || []).reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    } catch (err) {
      console.error('Failed to fetch cart count', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  useEffect(() => {
    if (token) {
      fetchCartCount();
      const interval = setInterval(fetchCartCount, 5000);
      return () => clearInterval(interval);
    }
  }, [token]);

  return (
    <section className="topBarSection">
      <div className="companyTitle">
        <Link to="/" className="link">
          <h2>Taste</h2>
        </Link>
      </div>

      <div className="searchBar">
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={handleSearchChange}
        />
      </div>

      <div className="userAuth">
        {token ? (
          <>
           {/* ⭐ Display Username */}
            <span style={{
             marginRight: '12px',
             fontWeight: '600',
              fontSize: '16px'
                }}>
               Hi, {username} 👋
              </span>
            {/* Cart Button */}
            <button
              onClick={() => navigate('/cart')}
              style={{
                backgroundColor: '#4caf50',
                color: 'white',
                border: 'none',
                padding: '8px 15px',
                borderRadius: '7px',
                cursor: 'pointer',
                marginRight: '10px',
                position: 'relative',
                fontWeight: '600',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#4caf50'}
            >
              🛒 Cart
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  backgroundColor: '#ff5722',
                  color: 'white',
                  borderRadius: '50%',
                  padding: '2px 6px',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  minWidth: '20px',
                  textAlign: 'center'
                }}>
                  {cartCount}
                </span>
              )}
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: 'orangered',
                color: 'white',
                border: 'none',
                padding: '8px 15px',
                borderRadius: '7px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#ff4500'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'orangered'}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="link">Login</Link> /{' '}
            <Link to="/signup" className="link">SignUp</Link>
          </>
        )}
      </div>
    </section>
  );
};

export default TopBar;
