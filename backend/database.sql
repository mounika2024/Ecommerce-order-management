-- E-Commerce Order Management System Database Schema
-- MySQL Database Setup

-- Create Database
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- Create Users Table
CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  apiToken VARCHAR(255) UNIQUE,
  role ENUM('customer', 'admin') DEFAULT 'customer',
  phone VARCHAR(20),
  street VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  zipCode VARCHAR(20),
  country VARCHAR(100),
  isActive BOOLEAN DEFAULT true,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_userId (userId),
  INDEX idx_apiToken (apiToken)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Orders Table
CREATE TABLE IF NOT EXISTS Orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  orderId VARCHAR(255) UNIQUE NOT NULL,
  userId VARCHAR(255) NOT NULL,
  items JSON NOT NULL,
  totalAmount DECIMAL(10, 2) NOT NULL,
  tax DECIMAL(10, 2) DEFAULT 0,
  discount DECIMAL(10, 2) DEFAULT 0,
  finalAmount DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  paymentMethod ENUM('credit_card', 'debit_card', 'paypal', 'upi', 'cash_on_delivery') NOT NULL,
  paymentStatus ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  street VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  zipCode VARCHAR(20) NOT NULL,
  country VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  trackingNumber VARCHAR(255),
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_orderId (orderId),
  INDEX idx_userId (userId),
  INDEX idx_status (status),
  INDEX idx_createdAt (createdAt),
  FOREIGN KEY (userId) REFERENCES Users(userId) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create sample admin user (password: admin123 - hashed with bcryptjs)
-- Note: You can insert actual hashed password here if needed
INSERT IGNORE INTO Users (userId, name, email, password, apiToken, role, isActive) 
VALUES (
  UUID(),
  'Admin User',
  'admin@example.com',
  '$2a$10$YourHashedPasswordHere', -- Replace with actual bcrypt hash if needed
  'admin-api-token-12345',
  'admin',
  true
);

-- Sample customer user
INSERT IGNORE INTO Users (userId, name, email, password, apiToken, role, isActive) 
VALUES (
  UUID(),
  'Test Customer',
  'customer@example.com',
  '$2a$10$YourHashedPasswordHere', -- Replace with actual bcrypt hash if needed
  'customer-api-token-12345',
  'customer',
  true
);

-- Display table structure confirmation
SELECT 'Users table created successfully' as Status;
SELECT 'Orders table created successfully' as Status;


CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  orderId VARCHAR(255) UNIQUE NOT NULL,
  userId VARCHAR(255) NOT NULL,
  items JSON NOT NULL,
  totalAmount DECIMAL(10,2) NOT NULL,
  tax DECIMAL(10,2) DEFAULT 0,
  discount DECIMAL(10,2) DEFAULT 0,
  finalAmount DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  paymentMethod ENUM('credit_card', 'debit_card', 'paypal', 'upi', 'cash_on_delivery') NOT NULL,
  paymentStatus ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  street VARCHAR(255) NOT NULL,
  city VARCHAR(255) NOT NULL,
  state VARCHAR(255) NOT NULL,
  zipCode VARCHAR(255) NOT NULL,
  country VARCHAR(255) NOT NULL,
  phone VARCHAR(255) NOT NULL,
  trackingNumber VARCHAR(255),
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_userId (userId),
  INDEX idx_status (status)
);

DROP TABLE orders;

CREATE TABLE contacts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject ENUM('general', 'support', 'billing', 'feature', 'partnership', 'other') NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied', 'closed') DEFAULT 'new',
  priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
  userId VARCHAR(255),
  ipAddress VARCHAR(45),
  userAgent TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_status (status),
  INDEX idx_subject (subject),
  INDEX idx_createdAt (createdAt),
  INDEX idx_userId (userId),
  
  FOREIGN KEY (userId) REFERENCES users(userId) ON DELETE SET NULL
);

DROP TABLE users;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  apiToken VARCHAR(255) UNIQUE,
  role ENUM('customer', 'admin') DEFAULT 'customer',
  phone VARCHAR(255),
  street VARCHAR(255),
  city VARCHAR(255),
  state VARCHAR(255),
  zipCode VARCHAR(255),
  country VARCHAR(255),
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);