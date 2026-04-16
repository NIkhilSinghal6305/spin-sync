-- Create database
CREATE DATABASE IF NOT EXISTS spin_sync;
USE spin_sync;

-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS adminNotifications;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS users;

-- Users table (no more firebaseId, uses passwordHash + role)
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  passwordHash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  phone VARCHAR(20),
  address VARCHAR(500),
  city VARCHAR(100),
  zipCode VARCHAR(20),
  profileImage LONGTEXT,
  role VARCHAR(20) DEFAULT 'USER',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description LONGTEXT,
  category VARCHAR(100),
  price DECIMAL(10, 2) NOT NULL,
  unit VARCHAR(50) DEFAULT 'per_kg',
  estimatedTime INT,
  image LONGTEXT,
  isActive BOOLEAN DEFAULT true,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_isActive (isActive),
  INDEX idx_category (category)
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id VARCHAR(36) PRIMARY KEY,
  userId VARCHAR(36) NOT NULL,
  serviceId VARCHAR(36) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  totalPrice DECIMAL(10, 2) NOT NULL,
  scheduledDate TIMESTAMP,
  pickupAddress VARCHAR(500),
  notes LONGTEXT,
  status VARCHAR(50) DEFAULT 'PENDING',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (serviceId) REFERENCES services(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_serviceId (serviceId),
  INDEX idx_status (status)
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id VARCHAR(36) PRIMARY KEY,
  bookingId VARCHAR(36) NOT NULL,
  userId VARCHAR(36) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  stripePaymentIntentId VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (bookingId) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_bookingId (bookingId),
  INDEX idx_userId (userId),
  INDEX idx_status (status),
  UNIQUE KEY unique_booking_payment (bookingId)
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id VARCHAR(36) PRIMARY KEY,
  bookingId VARCHAR(36) NOT NULL,
  userId VARCHAR(36) NOT NULL,
  rating INT NOT NULL,
  comment LONGTEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (bookingId) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_bookingId (bookingId),
  INDEX idx_userId (userId),
  UNIQUE KEY unique_booking_review (bookingId)
);

-- AdminNotifications table
CREATE TABLE IF NOT EXISTS adminNotifications (
  id VARCHAR(36) PRIMARY KEY,
  bookingId VARCHAR(36),
  message VARCHAR(500),
  type VARCHAR(50),
  isRead BOOLEAN DEFAULT false,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (bookingId) REFERENCES bookings(id) ON DELETE SET NULL,
  INDEX idx_isRead (isRead),
  INDEX idx_type (type)
);

-- Insert sample services
INSERT INTO services (id, name, description, category, price, unit, isActive)
VALUES 
  ('service-1', 'Standard Wash', 'Regular washing service for everyday clothes', 'Washing', 25.00, 'per_kg', true),
  ('service-2', 'Dry Cleaning', 'Professional dry cleaning for delicate fabrics', 'Dry Cleaning', 45.00, 'per_piece', true),
  ('service-3', 'Express Service', 'Same-day laundry service', 'Express', 35.00, 'per_kg', true),
  ('service-4', 'Ironing Service', 'Professional pressing and ironing', 'Ironing', 20.00, 'per_item', true),
  ('service-5', 'Stain Removal', 'Special treatment for tough stains', 'Stain Removal', 30.00, 'per_piece', true),
  ('service-6', 'Bulk Wash', 'Discounted bulk washing for large loads', 'Washing', 15.00, 'per_kg', true);
