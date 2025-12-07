-- SQL Export from SQLite Database (FIXED for phpMyAdmin)
-- Generated: 2025-12-06
-- Database: stock_market_chatbot
-- IMPORTANT: Pehle 'stock_market_chatbot' database select karo (left sidebar), phir import karo!

SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
SET time_zone = '+00:00';

-- Use database (only if not already selected)
USE `stock_market_chatbot`;

-- Table structure for `chat_history`
DROP TABLE IF EXISTS `chat_history`;
CREATE TABLE `chat_history` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255),
    message TEXT NOT NULL,
    response TEXT NOT NULL,
    symbol VARCHAR(50),
    market_type VARCHAR(50),
    analysis_data TEXT,
    score_data TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table structure for `user_preferences`
DROP TABLE IF EXISTS `user_preferences`;
CREATE TABLE `user_preferences` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255) UNIQUE,
    preferred_market VARCHAR(50) DEFAULT 'US',
    preferred_language VARCHAR(50) DEFAULT 'hinglish',
    notification_enabled TINYINT DEFAULT 0,
    saved_stocks TEXT,
    saved_cryptos TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table structure for `saved_symbols`
DROP TABLE IF EXISTS `saved_symbols`;
CREATE TABLE `saved_symbols` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255),
    symbol VARCHAR(50) NOT NULL,
    symbol_type VARCHAR(50) NOT NULL,
    market VARCHAR(50),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table structure for `analysis_history`
DROP TABLE IF EXISTS `analysis_history`;
CREATE TABLE `analysis_history` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255),
    symbol VARCHAR(50) NOT NULL,
    market_type VARCHAR(50),
    analysis_data TEXT,
    score_data TEXT,
    prediction_data TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table structure for `chart_analysis`
DROP TABLE IF EXISTS `chart_analysis`;
CREATE TABLE `chart_analysis` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255),
    symbol VARCHAR(50),
    chart_image_path TEXT,
    analysis_result TEXT,
    probabilities TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- End of export
