import React from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../api';

const SearchResults = ({ firms, searchQuery }) => {
  if (!searchQuery) return null;

  if (firms.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        margin: '20px'
      }}>
        <p style={{ fontSize: '20px', color: '#666', marginBottom: '10px' }}>
          😔 No restaurants found serving "{searchQuery}"
        </p>
        <p style={{ fontSize: '14px', color: '#999' }}>
          Try searching for something else
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h3 style={{ fontSize: '24px', marginBottom: '20px' }}>
        Restaurants serving "{searchQuery}" ({firms.length})
      </h3>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px'
      }}>
        {firms.map((firm) => (
          <Link 
            to={`/products/${firm._id}/${firm.firmName}`} 
            key={firm._id} 
            className='link'
            style={{ textDecoration: 'none' }}
          >
            <div style={{
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.12)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img 
                  src={`${API_URL}/uploads/${firm.image}`} 
                  alt={firm.firmName}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                {firm.offer && (
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    background: 'rgba(255, 87, 34, 0.9)',
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontWeight: '600',
                    fontSize: '14px'
                  }}>
                    {firm.offer}
                  </div>
                )}
              </div>
              
              <div style={{ padding: '16px' }}>
                <strong style={{ fontSize: '18px', color: '#333', display: 'block', marginBottom: '8px' }}>
                  {firm.firmName}
                </strong>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>
                  {firm.region?.join(', ')}
                </div>
                <div style={{ fontSize: '14px', color: '#999' }}>
                  {firm.area}
                </div>
                <div style={{
                  marginTop: '8px',
                  padding: '6px 10px',
                  background: '#f0f9ff',
                  borderRadius: '6px',
                  fontSize: '13px',
                  color: '#0369a1',
                  fontWeight: '500'
                }}>
                  ✓ Has {firm.matchedProduct}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
