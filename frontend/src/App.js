import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OrdersPage from './pages/OrdersPage';
import CreateOrderPage from './pages/CreateOrderPage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import OrderDetailPage from './pages/OrderDetailPage';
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
        {!isAuthenticated && <nav className="navbar public-navbar">
          <div className="navbar-content">
            <div className="navbar-brand">
              <h2>🛒 E-Commerce Order System</h2>
            </div>
            <div className="navbar-menu">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/contact" className="nav-link">Contact</Link>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </div>
          </div>
        </nav>}

        {isAuthenticated && <nav className="navbar">
          <div className="navbar-content">
            <div className="navbar-brand">
              <h2>🛒 E-Commerce Order System</h2>
            </div>
            <div className="navbar-menu">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/orders" className="nav-link">My Orders</Link>
              <Link to="/create-order" className="nav-link">Create Order</Link>
              <Link to="/about" className="nav-link">About</Link>
              <Link to="/contact" className="nav-link">Contact</Link>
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
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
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
            <Route
              path="/order-detail/:orderId"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <OrderDetailPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
