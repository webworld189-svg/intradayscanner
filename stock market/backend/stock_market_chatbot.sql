-- SQL Export from SQLite Database
-- Generated: 2025-12-06 02:15:58
-- Database: stock_market_chatbot

SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
SET time_zone = '+00:00';

-- CREATE DATABASE IF NOT EXISTS `stock_market_chatbot`;
-- Use database (works even if already selected)
USE `stock_market_chatbot`;

-- Table structure for `chat_history`
DROP TABLE IF EXISTS `chat_history`;
CREATE TABLE `chat_history` (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id TEXT,
                    message TEXT NOT NULL,
                    response TEXT NOT NULL,
                    symbol TEXT,
                    market_type TEXT,
                    analysis_data TEXT,
                    score_data TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

-- Data for table `chat_history`
INSERT INTO `chat_history` (`id`, `user_id`, `message`, `response`, `symbol`, `market_type`, `analysis_data`, `score_data`, `created_at`) VALUES (1, 'init', 'Database initialization', 'Database created successfully', NULL, NULL, NULL, NULL, '2025-12-05 20:00:31');
INSERT INTO `chat_history` (`id`, `user_id`, `message`, `response`, `symbol`, `market_type`, `analysis_data`, `score_data`, `created_at`) VALUES (2, 'init', 'Database initialization', 'Database created successfully', NULL, NULL, NULL, NULL, '2025-12-05 20:29:51');

-- Table structure for `user_preferences`
DROP TABLE IF EXISTS `user_preferences`;
CREATE TABLE `user_preferences` (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id TEXT UNIQUE,
                    preferred_market TEXT DEFAULT 'US',
                    preferred_language TEXT DEFAULT 'hinglish',
                    notification_enabled INTEGER DEFAULT 0,
                    saved_stocks TEXT,
                    saved_cryptos TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

-- Table structure for `saved_symbols`
DROP TABLE IF EXISTS `saved_symbols`;
CREATE TABLE `saved_symbols` (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id TEXT,
                    symbol TEXT NOT NULL,
                    symbol_type TEXT NOT NULL,
                    market TEXT,
                    notes TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

-- Table structure for `analysis_history`
DROP TABLE IF EXISTS `analysis_history`;
CREATE TABLE `analysis_history` (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id TEXT,
                    symbol TEXT NOT NULL,
                    market_type TEXT,
                    analysis_data TEXT,
                    score_data TEXT,
                    prediction_data TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

-- Table structure for `chart_analysis`
DROP TABLE IF EXISTS `chart_analysis`;
CREATE TABLE `chart_analysis` (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id TEXT,
                    symbol TEXT,
                    chart_image_path TEXT,
                    analysis_result TEXT,
                    probabilities TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

-- End of export
