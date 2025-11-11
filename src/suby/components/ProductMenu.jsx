// ProductMenu.jsx

import React, { useState, useEffect } from 'react';
import { API_URL } from '../api';
import { useParams } from 'react-router-dom';
import TopBar from './TopBar';
import API from '../api';

const ProductMenu = () => {
  const [products, setProducts] = useState([]);
  const [cartMap, setCartMap] = useState({}); // Map productId => quantity
  const { firmId, firmName } = useParams();

  const productHandler = async () => {
    try {
      const response = await fetch(`${API_URL}/product/${firmId}/products`);
      const newProductData = await response.json();
      setProducts(newProductData.products);
    } catch (error) {
      console.log("failed to fetch product data", error);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await API.get('/cart');
      // Map productId => quantity
      const map = {};
      (res.data.products || []).forEach(item => {
        map[item.product._id] = item.quantity;
      });
      setCartMap(map);
    } catch (err) {
      // Optionally alert error
    }
  };

 // ProductMenu.jsx partial snippet
const handleAddToCart = async (productId) => {
  try {
    await API.post('/cart/add', { productId, quantity: 1 });
    fetchCart(); // <- this line refreshes the quantity UI
  } catch (error) {
    alert("Could not add product to cart");
  }
};


  const handleDecreaseCart = async (productId) => {
    if (cartMap[productId] && cartMap[productId] > 1) {
      await API.post('/cart/add', { productId, quantity: -1 }); // Backend should decrease
    } else {
      await API.post('/cart/remove', { productId });
    }
    fetchCart();
  };

  useEffect(() => {
    productHandler();
    fetchCart();
  }, [firmId]);

  return (
    <>
      <TopBar />
      <section className="productSection">
        <h3>{firmName}</h3>
        {products.map((item) => (
          <div className="productBox" key={item._id}>
            <div>
              <div><strong>{item.productName}</strong></div>
              <div>₹{item.price}</div>
              <div>{item.description}</div>
            </div>
            <div className='productGroup'>
              <img src={`${API_URL}/uploads/${item.image}`} alt="firmImage" />
              {/* Button/UI for qty control */}
               
               <div className='cartActions' style={{ display: 'flex', alignItems: 'center', marginTop: 8 }}>
  {cartMap[item._id] > 0 ? (
    <>
      <button onClick={() => handleDecreaseCart(item._id)} style={{ fontSize: 18, borderRadius: "50%", width: 32, height: 32 }}>–</button>
      <span style={{ margin: "0 10px", fontWeight: 500 }}>{cartMap[item._id]}</span>
      <button onClick={() => handleAddToCart(item._id)} style={{ fontSize: 18, borderRadius: "50%", width: 32, height: 32 }}>+</button>
    </>
  ) : (
    <button onClick={() => handleAddToCart(item._id)} className="addButton">ADD</button>
  )}
</div>

            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default ProductMenu;
