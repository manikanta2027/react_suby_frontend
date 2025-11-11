// export const API_URL = "https://backend-nodejs-suby-iuzh.onrender.com"

export const API_URL = "https://backend-nodejs-suby-iuzh.onrender.com"

// ✅ Your existing code — unchanged
// export const API_URL = "http://localhost:4000"

import axios from 'axios';

// ✅ Create axios instance
const API = axios.create({
  baseURL: API_URL,
  headers:{
     'Content-Type': 'application/json', 
  } // use the constant defined above
});

// ✅ Automatically attach JWT token from localStorage
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;  // ✅ standard header
  }
  return req;
});


export default API;

// ---------------------------------------------
// ✅ Added enhancements below (without modifying above)
// ---------------------------------------------

// ✅ Handle token expiry or invalid token globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      alert("Session expired. Please log in again.");
      localStorage.removeItem('token');
      window.location.href = "/login"; // redirect user to login
    } else if (error.response && error.response.status === 500) {
      console.error("Server error:", error.response.data);
      alert("Something went wrong on the server. Please try again later.");
    }
    return Promise.reject(error);
  }
);

