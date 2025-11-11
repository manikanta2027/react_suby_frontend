import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  
  console.log('🔍 ProtectedRoute checking token:', token);
  console.log('🔍 Token type:', typeof token);
  console.log('🔍 Token exists?', !!token);
  
  // If no token, redirect to login
  if (!token) {
    console.log('❌ NO TOKEN - Redirecting to /login');
    return <Navigate to="/login" replace />;
  }
  
  console.log('✅ TOKEN EXISTS - Showing protected content');
  // If token exists, show the protected content
  return children;
};

export default ProtectedRoute;
