import React from 'react'
import LandingPage from './suby/pages/LandingPage'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import ProductMenu from './suby/components/ProductMenu'

// User auth & cart pages
import LoginPage from './suby/pages/Login'
import SignupPage from './suby/pages/Signup'
import CartPage from './suby/pages/Cart'
import ForgotPassword from "./suby/pages/ForgotPassword";
import ResetPassword from "./suby/pages/ResetPassword";


// ✅ Import the ProtectedRoute component
import ProtectedRoute from '../src/suby/components/ProtectedRoute'  // Adjust path based on where you saved it

const App = () => {
  return (
    <div>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />


        {/* Protected routes */}
        <Route 
          path='/' 
          element={
            <ProtectedRoute>
              <LandingPage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path='/products/:firmId/:firmName' 
          element={
            <ProtectedRoute>
              <ProductMenu />
            </ProtectedRoute>
          } 
        />

        <Route 
          path='/cart' 
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  )
}

export default App
