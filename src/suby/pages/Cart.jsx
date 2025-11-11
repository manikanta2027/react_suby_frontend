import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { API_URL } from '../api';
import TopBar from '../components/TopBar';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(null);
  const [orderPlacing, setOrderPlacing] = useState(false); // ✅ Add this
  const navigate = useNavigate();

  // Detect mobile screen
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const formatPrice = (price) => {
    return price.toLocaleString('en-IN');
  };

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await API.get('/cart');
      console.log('Cart data:', res.data);
      setCart(res.data.products || []);
      setError(null);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch cart:', err);
      setError(err.response?.data?.error || 'Failed to load cart');
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      setUpdating(true);
      await API.post('/cart/remove', { productId });
      await fetchCart();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to remove item');
    } finally {
      setUpdating(false);
    }
  };

  const updateQuantity = async (productId, change) => {
    try {
      setUpdating(true);
      await API.post('/cart/add', { productId, quantity: change });
      await fetchCart();
    } catch (err) {
      console.error('Failed to update quantity:', err);
      alert('Failed to update quantity');
    } finally {
      setUpdating(false);
    }
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.product?.price) || 0;
      const quantity = item.quantity || 0;
      return total + (price * quantity);
    }, 0);
  };

  // ✅ Add this function to place order
  const placeOrder = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    try {
      setOrderPlacing(true);
      const res = await API.post('/orders/create');
      
      // Show success message
      alert(res.data.message || 'Order placed successfully! 🎉');
      
      // Refresh cart (will be empty now)
      await fetchCart();
      
      // Optional: Navigate to order history or home
      // navigate('/orders');
      navigate('/');
      
    } catch (error) {
      console.error('Order placement error:', error);
      alert(error.response?.data?.error || 'Failed to place order. Please try again.');
    } finally {
      setOrderPlacing(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  if (loading) {
    return (
      <>
        <TopBar />
        <div style={{ textAlign: 'center', padding: '40px', fontSize: '18px' }}>
          Loading your cart...
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <TopBar />
        <div style={{ textAlign: 'center', padding: '40px', color: 'red' }}>
          <p>Error: {error}</p>
          <button onClick={fetchCart} style={{ padding: '10px 20px', cursor: 'pointer' }}>
            Retry
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar />
      <div style={{ 
        maxWidth: '1200px', 
        margin: '20px auto', 
        padding: isMobile ? '0 10px' : '0 20px'
      }}>
        <h2 style={{ 
          fontSize: isMobile ? '22px' : '28px',
          marginBottom: '20px' 
        }}>
          My Cart
        </h2>
        
        {cart.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: isMobile ? '40px 20px' : '60px',
            background: 'white', 
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <p style={{ 
              fontSize: isMobile ? '18px' : '20px',
              color: '#666', 
              marginBottom: '20px' 
            }}>
              🛒 Your cart is empty
            </p>
            <button 
              onClick={() => navigate('/')}
              style={{
                backgroundColor: '#ff5722',
                color: 'white',
                border: 'none',
                padding: '12px 32px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Browse Restaurants
            </button>
          </div>
        ) : (
          <div>
            {/* Cart Items - your existing code */}
            {cart.map(item => {
              const product = item.product || {};
              const productId = product._id;
              const productName = product.productName || product.name || 'Unknown Product';
              const productPrice = parseFloat(product.price) || 0;
              const productImage = product.image || '';
              const quantity = item.quantity || 1;

              return (
                <div 
                  key={productId} 
                  style={{ 
                    background: 'white',
                    borderRadius: '12px',
                    padding: isMobile ? '15px' : '20px',
                    marginBottom: '16px',
                    display: 'flex',
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '12px' : '20px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    alignItems: isMobile ? 'stretch' : 'center',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    gap: '15px',
                    alignItems: 'center',
                    flex: isMobile ? 'none' : 1
                  }}>
                    {productImage ? (
                      <img 
                        src={`${API_URL}/uploads/${productImage}`} 
                        alt={productName}
                        style={{
                          width: isMobile ? '80px' : '120px',
                          height: isMobile ? '80px' : '120px',
                          borderRadius: '10px',
                          objectFit: 'cover',
                          flexShrink: 0
                        }}
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="120"%3E%3Crect fill="%23f0f0f0" width="120" height="120"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-size="14"%3ENo Image%3C/text%3E%3C/svg%3E';
                        }}
                      />
                    ) : (
                      <div style={{
                        width: isMobile ? '80px' : '120px',
                        height: isMobile ? '80px' : '120px',
                        borderRadius: '10px',
                        background: '#f0f0f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#999',
                        fontSize: '14px',
                        flexShrink: 0
                      }}>
                        No Image
                      </div>
                    )}

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3 style={{ 
                        margin: '0 0 8px 0', 
                        fontSize: isMobile ? '16px' : '18px',
                        wordBreak: 'break-word'
                      }}>
                        {productName}
                      </h3>
                      <p style={{ 
                        margin: '0', 
                        color: '#666',
                        fontSize: isMobile ? '14px' : '16px'
                      }}>
                        ₹{formatPrice(productPrice)}
                      </p>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: isMobile ? 'stretch' : 'center',
                    gap: isMobile ? '12px' : '20px'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px'
                    }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px',
                        background: '#f5f5f5',
                        padding: '8px 12px',
                        borderRadius: '8px'
                      }}>
                        <button 
                          onClick={() => updateQuantity(productId, -1)}
                          disabled={quantity <= 1 || updating}
                          style={{
                            width: '28px',
                            height: '28px',
                            border: 'none',
                            background: 'white',
                            borderRadius: '50%',
                            cursor: (quantity <= 1 || updating) ? 'not-allowed' : 'pointer',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            color: '#ff5722',
                            opacity: (quantity <= 1 || updating) ? 0.5 : 1,
                            transition: 'all 0.2s'
                          }}
                        >
                          −
                        </button>
                        <span style={{ 
                          fontWeight: '600', 
                          fontSize: '16px', 
                          minWidth: '30px', 
                          textAlign: 'center' 
                        }}>
                          {quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(productId, 1)}
                          disabled={updating}
                          style={{
                            width: '28px',
                            height: '28px',
                            border: 'none',
                            background: 'white',
                            borderRadius: '50%',
                            cursor: updating ? 'not-allowed' : 'pointer',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            color: '#ff5722',
                            opacity: updating ? 0.5 : 1,
                            transition: 'all 0.2s'
                          }}
                        >
                          +
                        </button>
                      </div>

                      <div style={{ 
                        fontSize: '18px', 
                        fontWeight: '600',
                        textAlign: 'right',
                        minWidth: isMobile ? 'auto' : '80px'
                      }}>
                        ₹{formatPrice(productPrice * quantity)}
                      </div>
                    </div>

                    <button 
                      onClick={() => removeFromCart(productId)}
                      disabled={updating}
                      style={{
                        background: 'none',
                        border: '1px solid #ff5722',
                        color: '#ff5722',
                        padding: isMobile ? '10px' : '6px 16px',
                        borderRadius: '6px',
                        cursor: updating ? 'not-allowed' : 'pointer',
                        fontSize: '14px',
                        fontWeight: '500',
                        opacity: updating ? 0.5 : 1,
                        transition: 'all 0.2s',
                        width: isMobile ? '100%' : 'auto'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Bill Summary */}
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: isMobile ? '20px' : '24px',
              marginTop: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{ 
                margin: '0 0 20px 0', 
                fontSize: isMobile ? '18px' : '20px'
              }}>
                Bill Details
              </h3>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '12px 0', 
                fontSize: isMobile ? '14px' : '15px',
                color: '#666' 
              }}>
                <span>Item Total</span>
                <span>₹{formatPrice(calculateTotal())}</span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '12px 0', 
                fontSize: isMobile ? '14px' : '15px',
                color: '#666' 
              }}>
                <span>Delivery Fee</span>
                <span>₹40</span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '12px 0', 
                fontSize: isMobile ? '14px' : '15px',
                color: '#666' 
              }}>
                <span>GST (5%)</span>
                <span>₹{formatPrice(Math.round(calculateTotal() * 0.05))}</span>
              </div>

              <div style={{ height: '1px', background: '#e0e0e0', margin: '12px 0' }}></div>

              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                paddingTop: '16px', 
                fontSize: isMobile ? '16px' : '18px',
                fontWeight: 'bold' 
              }}>
                <span>To Pay</span>
                <span>₹{formatPrice(calculateTotal() + 40 + Math.round(calculateTotal() * 0.05))}</span>
              </div>

              {/* ✅ Updated Place Order Button */}
              <button 
                onClick={placeOrder}
                disabled={orderPlacing || updating || cart.length === 0}
                style={{
                  width: '100%',
                  backgroundColor: (orderPlacing || updating || cart.length === 0) ? '#ccc' : '#4caf50',
                  color: 'white',
                  border: 'none',
                  padding: '14px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: (orderPlacing || updating || cart.length === 0) ? 'not-allowed' : 'pointer',
                  marginTop: '20px',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                  if (!orderPlacing && !updating && cart.length > 0) {
                    e.target.style.backgroundColor = '#45a049';
                  }
                }}
                onMouseOut={(e) => {
                  if (!orderPlacing && !updating && cart.length > 0) {
                    e.target.style.backgroundColor = '#4caf50';
                  }
                }}
              >
                {orderPlacing ? 'Placing Order...' : updating ? 'Updating Cart...' : 'Place Order 🎉'}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
