import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OrdersPage from './pages/OrdersPage';
import CreateOrderPage from './pages/CreateOrderPage';
import './App.css';

// Protected Route Component
function ProtectedRoute({ children, isAuthenticated }) {
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Router>
      <div className="app">
        {isAuthenticated && <nav className="navbar">
          <div className="navbar-content">
            <div className="navbar-brand">
              <h2>🛒 E-Commerce Order System</h2>
            </div>
            <div className="navbar-menu">
              <a href="/orders" className="nav-link">My Orders</a>
              <a href="/create-order" className="nav-link">Create Order</a>
              <span className="user-info">👤 {user?.name}</span>
              <button 
                onClick={() => {
                  localStorage.removeItem('jwtToken');
                  localStorage.removeItem('apiToken');
                  localStorage.removeItem('user');
                  window.location.href = '/login';
                }}
                className="nav-link logout"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>}

        <main className="main-content">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/orders"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <OrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/create-order"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <CreateOrderPage />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to={isAuthenticated ? "/orders" : "/login"} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
