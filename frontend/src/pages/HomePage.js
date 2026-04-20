import React from 'react';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to E-Commerce Order System</h1>
          <p className="hero-subtitle">
            Manage your orders efficiently with our powerful platform. Create, track, and manage orders seamlessly.
          </p>
          <div className="hero-buttons">
            <a href="/register" className="btn btn-primary">Get Started</a>
            <a href="/login" className="btn btn-secondary">Login</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-card">
            <h3>🚀 Fast & Secure</h3>
            <p>Lightning-fast order processing with enterprise-grade security</p>
          </div>
          <div className="floating-card">
            <h3>📊 Real-time Tracking</h3>
            <p>Monitor your orders in real-time with detailed status updates</p>
          </div>
          <div className="floating-card">
            <h3>💳 Multiple Payments</h3>
            <p>Support for credit cards, PayPal, UPI, and cash on delivery</p>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our Platform?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h3>Easy Order Creation</h3>
              <p>Create orders with multiple items, calculate totals automatically, and manage shipping details effortlessly.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔐</div>
              <h3>Secure Authentication</h3>
              <p>Dual authentication with JWT tokens and API tokens ensures your data is always protected.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Access your orders from any device - desktop, tablet, or mobile with our responsive interface.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Performance</h3>
              <p>Built with modern technologies for lightning-fast loading and smooth user experience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Order Analytics</h3>
              <p>Track order status, payment status, and get insights into your order history.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Admin Controls</h3>
              <p>Administrative features for managing all orders, users, and system settings.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of users who trust our platform for their order management needs.</p>
          <div className="cta-buttons">
            <a href="/register" className="btn btn-primary btn-large">Create Account</a>
            <a href="/about" className="btn btn-outline">Learn More</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;