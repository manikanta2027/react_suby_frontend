import React from 'react';
import API from '../utils/api';

const ProductCard = ({ product, fetchCart }) => {
  const addToCart = async () => {
    try {
      await API.post('/cart/add', { productId: product._id, quantity: 1 });
      alert('Product added to cart');
      if(fetchCart) fetchCart(); // refresh cart if needed
    } catch(err) {
      alert(err.response.data.error);
    }
  }

  return (
    <div style={{ border: '1px solid gray', padding: '10px', margin: '10px' }}>
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
