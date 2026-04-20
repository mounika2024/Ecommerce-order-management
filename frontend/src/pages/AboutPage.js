import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1>About Our E-Commerce Order System</h1>
          <p className="hero-subtitle">
            Revolutionizing order management with cutting-edge technology and user-centric design
          </p>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                To empower businesses and individuals with a seamless, secure, and efficient order management platform
                that simplifies the entire e-commerce process. We believe in making complex order workflows simple,
                transparent, and enjoyable for everyone involved.
              </p>
            </div>
            <div className="mission-image">
              <div className="image-placeholder">
                <span>🎯</span>
                <p>Mission Driven</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-highlight">
        <div className="container">
          <h2>Why We're Different</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <h3>Bank-Level Security</h3>
              <p>
                Your data is protected with enterprise-grade encryption and secure authentication methods.
                We use JWT tokens and API tokens to ensure your information stays safe.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>
                Built with modern technologies like React and Node.js for blazing-fast performance.
                Our optimized database queries ensure instant responses.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📱</div>
              <h3>Mobile First</h3>
              <p>
                Fully responsive design that works perfectly on all devices. Manage your orders
                from your phone, tablet, or desktop with the same great experience.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🤖</div>
              <h3>Smart Automation</h3>
              <p>
                Automated order processing, status updates, and notifications keep you informed
                without manual intervention. Focus on your business, not paperwork.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💳</div>
              <h3>Multiple Payment Options</h3>
              <p>
                Support for credit cards, debit cards, PayPal, UPI, and cash on delivery.
                Choose the payment method that works best for you.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <h3>Real-Time Analytics</h3>
              <p>
                Track your order performance with detailed analytics and reporting.
                Make data-driven decisions to grow your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <span>👨‍💻</span>
              </div>
              <h3>Frontend Developer</h3>
              <p>React Expert</p>
              <p>Crafting beautiful, responsive user interfaces</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span>🚀</span>
              </div>
              <h3>Backend Developer</h3>
              <p>Node.js Specialist</p>
              <p>Building robust APIs and secure authentication</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span>🗄️</span>
              </div>
              <h3>Database Engineer</h3>
              <p>MySQL Expert</p>
              <p>Designing efficient database schemas and queries</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span>🎨</span>
              </div>
              <h3>UI/UX Designer</h3>
              <p>Design Specialist</p>
              <p>Creating intuitive and attractive user experiences</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Orders Processed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5,000+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of satisfied users who trust our platform</p>
          <div className="cta-buttons">
            <a href="/register" className="btn btn-primary">Sign Up Now</a>
            <a href="/contact" className="btn btn-secondary">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;