-- Migration 002: Add Additional Indexes for Performance
-- Run after initial schema

USE house_plan_generator;

-- Add composite indexes for common queries
ALTER TABLE projects ADD INDEX idx_user_created (user_id, created_at);
ALTER TABLE projects ADD INDEX idx_user_favorite (user_id, is_favorite);
ALTER TABLE payments ADD INDEX idx_user_status (user_id, status);
ALTER TABLE downloads ADD INDEX idx_user_downloaded (user_id, downloaded_at);
ALTER TABLE blog_posts ADD INDEX idx_published (is_published, published_at);
ALTER TABLE faqs ADD INDEX idx_active_order (is_active, display_order);

