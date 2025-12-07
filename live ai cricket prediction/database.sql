-- Cricket AI Prediction Database Schema
-- Import this file into phpMyAdmin

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- Database: cricket_ai_prediction
CREATE DATABASE IF NOT EXISTS `cricket_ai_prediction` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `cricket_ai_prediction`;

-- Drop existing admin table if it exists (to avoid column name conflicts)
DROP TABLE IF EXISTS `admin`;

-- Table structure for table `admin`
CREATE TABLE `admin` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `lastLogin` datetime DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default admin
INSERT INTO `admin` (`username`, `password`, `lastLogin`) VALUES
('admin', 'admin123', NULL)
ON DUPLICATE KEY UPDATE `username`=`username`;

-- Table structure for table `matches`
CREATE TABLE IF NOT EXISTS `matches` (
  `id` varchar(50) NOT NULL,
  `teams` json NOT NULL,
  `date` varchar(100) NOT NULL,
  `venue` varchar(255) NOT NULL,
  `status` enum('upcoming','live','completed') NOT NULL DEFAULT 'upcoming',
  `format` enum('T20','ODI','Test') NOT NULL DEFAULT 'T20',
  `tournament` varchar(255) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `type` enum('international','league') DEFAULT 'international',
  `scores` json DEFAULT NULL,
  `winProbability` json DEFAULT NULL,
  `winProbabilityHistory` json DEFAULT NULL,
  `currentOver` decimal(4,1) DEFAULT NULL,
  `currentBall` int(11) DEFAULT NULL,
  `pitch` text DEFAULT NULL,
  `weather` text DEFAULT NULL,
  `aiPrediction` int(11) DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `status` (`status`),
  KEY `format` (`format`),
  KEY `type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert matches data
INSERT INTO `matches` (`id`, `teams`, `date`, `venue`, `status`, `format`, `tournament`, `country`, `type`, `scores`, `winProbability`, `winProbabilityHistory`, `currentOver`, `currentBall`, `pitch`, `weather`, `aiPrediction`) VALUES
('1', '["India", "Australia"]', '2025-12-10 14:00 IST', 'Wankhede Stadium, Mumbai', 'live', 'T20', 'ICC T20 World Cup', 'India', 'international', '{"India": {"runs": 145, "wickets": 3, "overs": 15.2, "runRate": 9.45}, "Australia": {"runs": 0, "wickets": 0, "overs": 0, "runRate": 0}}', '{"India": 68, "Australia": 32}', '[{"over": 1, "team1": 50, "team2": 50}, {"over": 2, "team1": 52, "team2": 48}, {"over": 3, "team1": 55, "team2": 45}, {"over": 4, "team1": 58, "team2": 42}, {"over": 5, "team1": 60, "team2": 40}, {"over": 6, "team1": 62, "team2": 38}, {"over": 7, "team1": 64, "team2": 36}, {"over": 8, "team1": 65, "team2": 35}, {"over": 9, "team1": 66, "team2": 34}, {"over": 10, "team1": 67, "team2": 33}, {"over": 11, "team1": 67, "team2": 33}, {"over": 12, "team1": 68, "team2": 32}, {"over": 13, "team1": 68, "team2": 32}, {"over": 14, "team1": 68, "team2": 32}, {"over": 15, "team1": 68, "team2": 32}]', 15.2, 2, 'Batting friendly, good for spinners', 'Clear, 28°C, Humidity 65%', 72),
('2', '["England", "Pakistan"]', '2025-12-11 18:00 IST', 'Lord\'s, London', 'upcoming', 'ODI', 'Bilateral Series', 'England', 'international', NULL, NULL, NULL, NULL, NULL, 'Seam-friendly, overcast conditions expected', 'Partly cloudy, 18°C, Humidity 75%', 58),
('3', '["New Zealand", "South Africa"]', '2025-12-12 10:00 IST', 'Eden Park, Auckland', 'upcoming', 'T20', 'T20 Series', 'New Zealand', 'international', NULL, NULL, NULL, NULL, NULL, 'High-scoring ground, small boundaries', 'Sunny, 22°C, Humidity 60%', 65),
('4', '["West Indies", "Bangladesh"]', '2025-12-13 15:30 IST', 'Kensington Oval, Barbados', 'upcoming', 'ODI', 'ODI Series', 'West Indies', 'international', NULL, NULL, NULL, NULL, NULL, 'Pace-friendly, good bounce', 'Clear, 30°C, Humidity 70%', 55),
('5', '["Sri Lanka", "Afghanistan"]', '2025-12-14 19:00 IST', 'R. Premadasa Stadium, Colombo', 'upcoming', 'T20', 'T20 Series', 'Sri Lanka', 'international', NULL, NULL, NULL, NULL, NULL, 'Spinner-friendly, slow turn', 'Humid, 26°C, Humidity 80%', 62),
('6', '["Mumbai Indians", "Chennai Super Kings"]', '2025-12-15 19:30 IST', 'Wankhede Stadium, Mumbai', 'upcoming', 'T20', 'IPL 2025', 'India', 'league', NULL, NULL, NULL, NULL, NULL, 'Batting paradise, high scores expected', 'Clear, 28°C, Humidity 65%', 70),
('7', '["Royal Challengers Bangalore", "Kolkata Knight Riders"]', '2025-12-16 19:30 IST', 'M. Chinnaswamy Stadium, Bangalore', 'upcoming', 'T20', 'IPL 2025', 'India', 'league', NULL, NULL, NULL, NULL, NULL, 'Small ground, high scoring', 'Clear, 26°C, Humidity 70%', 68),
('8', '["Pakistan", "India"]', '2025-12-17 14:30 IST', 'Dubai International Stadium', 'upcoming', 'T20', 'Asia Cup 2025', 'UAE', 'international', NULL, NULL, NULL, NULL, NULL, 'Neutral pitch, balanced conditions', 'Hot, 35°C, Humidity 50%', 52),
('9', '["Australia", "England"]', '2025-12-18 10:00 IST', 'Melbourne Cricket Ground', 'upcoming', 'Test', 'The Ashes', 'Australia', 'international', NULL, NULL, NULL, NULL, NULL, 'Hard surface, good for pace bowling', 'Sunny, 25°C, Humidity 55%', 60),
('10', '["Bangladesh", "India"]', '2025-12-19 14:00 IST', 'Sher-e-Bangla Stadium, Dhaka', 'upcoming', 'ODI', 'Bilateral Series', 'Bangladesh', 'international', NULL, NULL, NULL, NULL, NULL, 'Slow pitch, favors spinners', 'Humid, 28°C, Humidity 75%', 45);

-- Table structure for table `predictions`
CREATE TABLE IF NOT EXISTS `predictions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `matchId` varchar(50) NOT NULL,
  `type` enum('next-ball','next-over','wicket-chance','run-probability') NOT NULL,
  `prediction` text NOT NULL,
  `confidence` int(11) DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `matchId` (`matchId`),
  CONSTRAINT `predictions_ibfk_1` FOREIGN KEY (`matchId`) REFERENCES `matches` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert predictions data
INSERT INTO `predictions` (`matchId`, `type`, `prediction`, `confidence`) VALUES
('1', 'next-ball', 'Dot ball (45%), Single (30%), Boundary (20%), Wicket (5%)', 85),
('1', 'next-over', '6-8 runs expected', 80);

-- Table structure for table `polls`
CREATE TABLE IF NOT EXISTS `polls` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `matchId` varchar(50) NOT NULL,
  `question` text NOT NULL,
  `options` json NOT NULL,
  `votes` json NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `matchId` (`matchId`),
  CONSTRAINT `polls_ibfk_1` FOREIGN KEY (`matchId`) REFERENCES `matches` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert polls data
INSERT INTO `polls` (`matchId`, `question`, `options`, `votes`) VALUES
('1', 'Who will win this match?', '["India", "Australia"]', '{"India": 1250, "Australia": 580}'),
('1', 'Will there be a century today?', '["Yes", "No"]', '{"Yes": 890, "No": 940}');

-- Table structure for table `commentary`
CREATE TABLE IF NOT EXISTS `commentary` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `matchId` varchar(50) NOT NULL,
  `ball` varchar(10) NOT NULL,
  `over` int(11) NOT NULL,
  `ballNumber` int(11) NOT NULL,
  `commentary` text NOT NULL,
  `runs` int(11) NOT NULL DEFAULT 0,
  `isWicket` tinyint(1) NOT NULL DEFAULT 0,
  `isBoundary` tinyint(1) NOT NULL DEFAULT 0,
  `batsman` varchar(100) DEFAULT NULL,
  `bowler` varchar(100) DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `matchId` (`matchId`),
  KEY `over_ball` (`over`, `ballNumber`),
  CONSTRAINT `commentary_ibfk_1` FOREIGN KEY (`matchId`) REFERENCES `matches` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert commentary data
INSERT INTO `commentary` (`matchId`, `ball`, `over`, `ballNumber`, `commentary`, `runs`, `isWicket`, `isBoundary`, `batsman`, `bowler`) VALUES
('1', '15.1', 15, 1, 'Full delivery outside off, driven to deep cover for a single.', 1, 0, 0, 'Virat Kohli', 'Pat Cummins'),
('1', '15.2', 15, 2, 'Short ball, pulled away to deep mid-wicket for FOUR!', 4, 0, 1, 'Rohit Sharma', 'Pat Cummins');

-- Table structure for table `statistics`
CREATE TABLE IF NOT EXISTS `statistics` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `matchId` varchar(50) NOT NULL,
  `teamStats` json DEFAULT NULL,
  `playerStats` json DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `matchId` (`matchId`),
  CONSTRAINT `statistics_ibfk_1` FOREIGN KEY (`matchId`) REFERENCES `matches` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert statistics data
INSERT INTO `statistics` (`matchId`, `teamStats`, `playerStats`) VALUES
('1', '{"India": {"totalRuns": 145, "wickets": 3, "overs": 15.2, "runRate": 9.45, "fours": 12, "sixes": 8}, "Australia": {"totalRuns": 0, "wickets": 0, "overs": 0, "runRate": 0, "fours": 0, "sixes": 0}}', '{"India": [{"name": "Rohit Sharma", "runs": 65, "balls": 42, "fours": 6, "sixes": 3, "strikeRate": 154.76}, {"name": "Virat Kohli", "runs": 45, "balls": 38, "fours": 4, "sixes": 2, "strikeRate": 118.42}], "Australia": []}');

-- Table structure for table `users`
CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

COMMIT;
