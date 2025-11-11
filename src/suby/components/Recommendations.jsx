import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { API_URL } from '../api';

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [algorithm, setAlgorithm] = useState('');

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const res = await API.get('/recommendations');
      setRecommendations(res.data.recommendations || []);
      setAlgorithm(res.data.algorithm || 'popularity-based');
      setLoading(false);
    } catch (err) {
      console.error('Failed to load recommendations:', err);
      setLoading(false);
    }
  };

  if (loading || !recommendations || recommendations.length === 0) {
    return null; // Don't show anything if no recommendations
  }

  return (
    <div style={{ 
      padding: '20px', 
      background: '#f8f9fa', 
      borderRadius: '12px', 
      margin: '20px'
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        marginBottom: '20px',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        <h3 style={{ margin: 0, fontSize: '22px' }}>
          🤖 AI Recommendations
        </h3>
        <span style={{
          padding: '6px 12px',
          background: algorithm === 'collaborative-filtering' ? '#e8f5e9' : '#fff3e0',
          border: `1px solid ${algorithm === 'collaborative-filtering' ? '#4caf50' : '#ff9800'}`,
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: '600',
          color: algorithm === 'collaborative-filtering' ? '#2e7d32' : '#e65100'
        }}>
          {algorithm === 'collaborative-filtering' ? '🧠 Based on Your Taste' : '📊 Popular Picks'}
        </span>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '15px'
      }}>
        {recommendations.slice(0, 6).map((product) => {
          const firm = product.firm?.[0];
          return (
            <Link
              key={product._id}
              to={firm ? `/products/${firm._id}/${firm.firmName}` : '#'}
              style={{ textDecoration: 'none' }}
            >
              <div style={{
                background: 'white',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                height: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
              }}
              >
                {product.image && (
                  <img
                    src={`${API_URL}/uploads/${product.image}`}
                    alt={product.productName}
                    style={{
                      width: '100%',
                      height: '150px',
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                )}
                <div style={{ padding: '12px' }}>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#333',
                    marginBottom: '4px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {product.productName}
                  </div>
                  <div style={{ fontSize: '13px', color: '#666', marginBottom: '4px' }}>
                    ₹{product.price}
                  </div>
                  {firm && (
                    <div style={{
                      fontSize: '12px',
                      color: '#999',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {firm.firmName}
                    </div>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Recommendations;
