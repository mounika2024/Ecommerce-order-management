import React, { useState } from 'react';
import { contactService } from '../services/apiService';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');
    setMessageType('');

    // Client-side validation
    if (!formData.name.trim()) {
      setSubmitMessage('Please enter your name.');
      setMessageType('error');
      setIsSubmitting(false);
      return;
    }

    if (!formData.email.trim()) {
      setSubmitMessage('Please enter your email address.');
      setMessageType('error');
      setIsSubmitting(false);
      return;
    }

    if (!formData.subject) {
      setSubmitMessage('Please select a subject.');
      setMessageType('error');
      setIsSubmitting(false);
      return;
    }

    if (!formData.message.trim()) {
      setSubmitMessage('Please enter your message.');
      setMessageType('error');
      setIsSubmitting(false);
      return;
    }

    if (formData.message.trim().length < 10) {
      setSubmitMessage('Message must be at least 10 characters long.');
      setMessageType('error');
      setIsSubmitting(false);
      return;
    }

    try {
      await contactService.submitContact(formData);
      setSubmitMessage('Thank you for your message! We\'ll get back to you soon.');
      setMessageType('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitMessage('Failed to send message. Please try again.');
      setMessageType('error');
      console.error('Contact form submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="hero-subtitle">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>
                Have questions about our E-Commerce Order System? Need help with your account?
                Want to suggest new features? We're here to help!
              </p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">📧</div>
                  <div className="method-content">
                    <h3>Email Us</h3>
                    <p>support@ecommerce-system.com</p>
                    <p>business@ecommerce-system.com</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">📞</div>
                  <div className="method-content">
                    <h3>Call Us</h3>
                    <p>+1 (555) 123-4567</p>
                    <p>Mon-Fri 9AM-6PM EST</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">📍</div>
                  <div className="method-content">
                    <h3>Visit Us</h3>
                    <p>123 Tech Street</p>
                    <p>San Francisco, CA 94105</p>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">💬</div>
                  <div className="method-content">
                    <h3>Live Chat</h3>
                    <p>Available 24/7</p>
                    <p>Click the chat button below</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h3>Follow Us</h3>
                <div className="social-icons">
                  <a href="#" className="social-link">📘</a>
                  <a href="#" className="social-link">🐦</a>
                  <a href="#" className="social-link">📷</a>
                  <a href="#" className="social-link">💼</a>
                </div>
              </div>
            </div>

            <div className="contact-form">
              <h2>Send us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="billing">Billing Question</option>
                    <option value="feature">Feature Request</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us how we can help you..."
                    rows="6"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {submitMessage && (
                  <div className={`submit-message ${messageType}`}>
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How do I create an account?</h3>
              <p>Click the "Register" button on the login page and fill out the registration form with your details.</p>
            </div>
            <div className="faq-item">
              <h3>How do I reset my password?</h3>
              <p>Use the "Forgot Password" link on the login page, or contact our support team for assistance.</p>
            </div>
            <div className="faq-item">
              <h3>What payment methods do you accept?</h3>
              <p>We accept credit cards, debit cards, PayPal, UPI, and cash on delivery for your convenience.</p>
            </div>
            <div className="faq-item">
              <h3>How do I track my orders?</h3>
              <p>Log in to your account and go to "My Orders" to see all your orders and their current status.</p>
            </div>
            <div className="faq-item">
              <h3>Is my data secure?</h3>
              <p>Yes, we use bank-level encryption and secure authentication to protect your personal information.</p>
            </div>
            <div className="faq-item">
              <h3>How do I contact customer support?</h3>
              <p>You can reach us via email, phone, or the contact form above. We're here to help!</p>
            </div>
          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="container">
          <h2>Find Us</h2>
          <div className="map-placeholder">
            <div className="map-content">
              <span>🗺️</span>
              <h3>Our Location</h3>
              <p>123 Tech Street, San Francisco, CA 94105</p>
              <p>Come visit us for a demo or just to say hello!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;