-- Create and use the database
CREATE DATABASE IF NOT EXISTS companion_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE companion_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    first_name  VARCHAR(100) NOT NULL,
    last_name   VARCHAR(100) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    aadhaar     VARCHAR(12)  NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings table (for future use)
CREATE TABLE IF NOT EXISTS bookings (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    user_id      INT NOT NULL,
    event_id     VARCHAR(50) NOT NULL,
    event_title  VARCHAR(255) NOT NULL,
    seats        VARCHAR(255),
    total_price  DECIMAL(10, 2) NOT NULL,
    booking_ref  VARCHAR(20) NOT NULL UNIQUE,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
