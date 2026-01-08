-- Run this in MySQL (phpMyAdmin or mysql CLI) to create database and table
CREATE DATABASE IF NOT EXISTS todo_db;
USE todo_db;

CREATE TABLE IF NOT EXISTS todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  completed TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Example insert
-- INSERT INTO todos (title, completed) VALUES ('Sample todo', 0);
