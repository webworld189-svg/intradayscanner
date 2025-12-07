-- Seed Data for House Plan Generator Database
-- Run this after schema.sql

USE house_plan_generator;

-- Insert Sample Users
INSERT INTO users (uid, name, email, role, subscription_plan, subscription_status, subscription_start_date) VALUES
('firebase_uid_1', 'Admin User', 'admin@houseplan.com', 'admin', 'premium', 'active', NOW()),
('firebase_uid_2', 'John Smith', 'john@example.com', 'user', 'premium', 'active', DATE_SUB(NOW(), INTERVAL 30 DAY)),
('firebase_uid_3', 'Sarah Johnson', 'sarah@example.com', 'user', 'free', NULL, NULL),
('firebase_uid_4', 'Michael Chen', 'michael@example.com', 'user', 'professional', 'active', DATE_SUB(NOW(), INTERVAL 15 DAY));

-- Insert Sample Projects
INSERT INTO projects (user_id, name, plot_size, unit, floors, bedrooms, bathrooms, kitchen, living_room, dining, study, utility, ceiling_height, roof_type, style, orientation, special_features, total_area, per_floor_area, is_favorite) VALUES
(2, 'Modern 3BHK Villa', 2000.00, 'sqft', 2, 3, 3, TRUE, TRUE, TRUE, FALSE, TRUE, 10.00, 'flat', 'modern', 'north', '["Balcony", "Terrace", "Garden"]', 1800.00, 900.00, TRUE),
(2, 'Luxury Mansion', 5000.00, 'sqft', 3, 4, 5, TRUE, TRUE, TRUE, TRUE, TRUE, 12.00, 'gable', 'luxury', 'south', '["Balcony", "Terrace", "Garden", "Pool", "Garage"]', 4500.00, 1500.00, FALSE),
(3, 'Minimalist Home', 1500.00, 'sqft', 1, 2, 2, TRUE, TRUE, FALSE, FALSE, FALSE, 10.00, 'flat', 'minimal', 'east', '["Balcony"]', 1200.00, 1200.00, TRUE),
(4, 'Traditional House', 3000.00, 'sqft', 2, 3, 3, TRUE, TRUE, TRUE, FALSE, TRUE, 11.00, 'sloped', 'traditional', 'west', '["Terrace", "Garden"]', 2700.00, 1350.00, FALSE);

-- Insert Sample Project Rooms
INSERT INTO project_rooms (project_id, room_type, length, width) VALUES
-- Project 1 (Modern 3BHK Villa)
(1, 'Bedroom 1', 12.00, 10.00),
(1, 'Bedroom 2', 11.00, 10.00),
(1, 'Bedroom 3', 10.00, 9.00),
(1, 'Bathroom 1', 8.00, 6.00),
(1, 'Bathroom 2', 7.00, 6.00),
(1, 'Bathroom 3', 6.00, 5.00),
(1, 'Kitchen', 12.00, 10.00),
(1, 'Living Room', 20.00, 15.00),
(1, 'Dining Room', 14.00, 12.00),
(1, 'Utility Room', 8.00, 6.00),
-- Project 2 (Luxury Mansion)
(2, 'Master Bedroom', 18.00, 15.00),
(2, 'Bedroom 2', 14.00, 12.00),
(2, 'Bedroom 3', 12.00, 11.00),
(2, 'Bedroom 4', 12.00, 10.00),
(2, 'Master Bathroom', 12.00, 10.00),
(2, 'Kitchen', 16.00, 12.00),
(2, 'Living Room', 25.00, 18.00),
(2, 'Dining Room', 16.00, 14.00),
(2, 'Study Room', 12.00, 10.00);

-- Insert Sample Generated Files
INSERT INTO generated_files (project_id, file_type, file_format, file_name, file_url) VALUES
(1, 'floor_plan_2d', 'png', 'floor-plan-2d.png', 'https://storage.example.com/files/floor-plan-2d.png'),
(1, 'floor_plan_2d', 'pdf', 'floor-plan-2d.pdf', 'https://storage.example.com/files/floor-plan-2d.pdf'),
(1, 'model_3d', 'gltf', 'model-3d.gltf', 'https://storage.example.com/files/model-3d.gltf'),
(1, 'elevation', 'png', 'elevation-front.png', 'https://storage.example.com/files/elevation-front.png'),
(2, 'floor_plan_2d', 'png', 'floor-plan-2d.png', 'https://storage.example.com/files/floor-plan-2d.png'),
(2, 'autocad', 'dwg', 'house-plan.dwg', 'https://storage.example.com/files/house-plan.dwg');

-- Insert Sample Payments
INSERT INTO payments (user_id, amount, currency, plan, period, payment_method, transaction_id, status, completed_at) VALUES
(2, 29.00, 'USD', 'premium', 'monthly', 'stripe', 'txn_stripe_123456', 'completed', DATE_SUB(NOW(), INTERVAL 30 DAY)),
(4, 99.00, 'USD', 'professional', 'monthly', 'paypal', 'txn_paypal_789012', 'completed', DATE_SUB(NOW(), INTERVAL 15 DAY)),
(2, 29.00, 'USD', 'premium', 'monthly', 'stripe', 'txn_stripe_345678', 'pending', NULL);

-- Insert Sample Downloads
INSERT INTO downloads (user_id, project_id, file_type, file_name, file_url) VALUES
(2, 1, 'png', 'floor-plan-2d.png', 'https://storage.example.com/files/floor-plan-2d.png'),
(2, 1, 'pdf', 'floor-plan-2d.pdf', 'https://storage.example.com/files/floor-plan-2d.pdf'),
(2, 1, 'gltf', 'model-3d.gltf', 'https://storage.example.com/files/model-3d.gltf'),
(4, 2, 'dwg', 'house-plan.dwg', 'https://storage.example.com/files/house-plan.dwg');

-- Insert Sample Contact Messages
INSERT INTO contact_messages (name, email, subject, message, status) VALUES
('Alice Brown', 'alice@example.com', 'Question about pricing', 'I would like to know more about your premium plans.', 'new'),
('Bob Wilson', 'bob@example.com', 'Feature request', 'Can you add more roof types?', 'read'),
('Carol Davis', 'carol@example.com', 'Technical support', 'I am having issues downloading my floor plan.', 'replied');

-- Insert Sample Newsletter Subscribers
INSERT INTO newsletter_subscribers (email, is_active) VALUES
('subscriber1@example.com', TRUE),
('subscriber2@example.com', TRUE),
('subscriber3@example.com', TRUE),
('unsubscribed@example.com', FALSE);

-- Insert Sample Testimonials
INSERT INTO testimonials (name, role, content, rating, is_approved) VALUES
('John Smith', 'Architect', 'This tool has revolutionized how I create floor plans. The 3D models are incredibly detailed and accurate.', 5, TRUE),
('Sarah Johnson', 'Homeowner', 'I was able to visualize my dream home before construction. The elevations helped me make better decisions.', 5, TRUE),
('Michael Chen', 'Contractor', 'The AutoCAD export feature is a game-changer. It saves me hours of manual work.', 5, TRUE),
('Emily White', 'Interior Designer', 'The variety of styles and customization options is impressive. Highly recommended!', 5, TRUE),
('David Lee', 'Real Estate Developer', 'Professional quality outputs at an affordable price. Great value for money.', 4, TRUE);

-- Insert Sample FAQs
INSERT INTO faqs (question, answer, category, display_order, is_active) VALUES
('How accurate are the generated floor plans?', 'Our AI-powered system generates highly accurate floor plans based on your specifications. However, we recommend consulting with a professional architect for final construction plans.', 'general', 1, TRUE),
('Can I edit the generated plans?', 'Yes, you can regenerate plans with different parameters. For advanced editing, you can download the AutoCAD files and modify them in CAD software.', 'general', 2, TRUE),
('What file formats are available for download?', 'You can download plans in PNG, PDF, DWG, DXF, OBJ, GLTF, and FBX formats.', 'downloads', 3, TRUE),
('Is there a limit on the number of projects?', 'Free users can create up to 3 projects. Premium subscribers get unlimited projects and downloads.', 'pricing', 4, TRUE),
('How long does it take to generate a plan?', 'Typically, 2D floor plans are generated in 1-2 minutes, while 3D models may take 2-3 minutes.', 'general', 5, TRUE),
('Can I use the plans for construction?', 'The generated plans are for visualization and planning purposes. For actual construction, please consult with a licensed architect or engineer.', 'legal', 6, TRUE);

-- Insert Sample Blog Posts
INSERT INTO blog_posts (title, slug, content, excerpt, author, tags, is_published, published_at) VALUES
('10 Tips for Designing Your Dream Home', '10-tips-designing-dream-home', '<p>Designing your dream home is an exciting journey...</p>', 'Discover essential tips for creating your perfect home design.', 'Admin User', '["design", "tips", "home"]', TRUE, DATE_SUB(NOW(), INTERVAL 5 DAY)),
('Understanding Floor Plan Symbols', 'understanding-floor-plan-symbols', '<p>Floor plans use various symbols to represent different elements...</p>', 'Learn how to read and understand floor plan symbols.', 'Admin User', '["education", "floor-plans"]', TRUE, DATE_SUB(NOW(), INTERVAL 10 DAY)),
('Modern vs Traditional Architecture', 'modern-vs-traditional-architecture', '<p>Choosing between modern and traditional architecture...</p>', 'Compare modern and traditional architectural styles.', 'Admin User', '["architecture", "comparison"]', FALSE, NULL);

-- Insert Sample Templates
INSERT INTO templates (name, description, category, plot_size, unit, floors, bedrooms, bathrooms, kitchen, living_room, dining, study, utility, ceiling_height, roof_type, style, orientation, special_features, preview_image, is_premium) VALUES
('Modern 3BHK Villa', 'A modern 3-bedroom villa with open floor plan', 'villa', 2000.00, 'sqft', 2, 3, 3, TRUE, TRUE, TRUE, FALSE, TRUE, 10.00, 'flat', 'modern', 'north', '["Balcony", "Terrace", "Garden"]', '/templates/modern-3bhk.jpg', FALSE),
('Luxury 4BHK Mansion', 'A luxurious 4-bedroom mansion with premium features', 'mansion', 5000.00, 'sqft', 3, 4, 5, TRUE, TRUE, TRUE, TRUE, TRUE, 12.00, 'gable', 'luxury', 'south', '["Balcony", "Terrace", "Garden", "Pool", "Garage"]', '/templates/luxury-4bhk.jpg', TRUE),
('Minimalist 2BHK', 'A clean and minimal 2-bedroom home', 'apartment', 1500.00, 'sqft', 1, 2, 2, TRUE, TRUE, FALSE, FALSE, FALSE, 10.00, 'flat', 'minimal', 'east', '["Balcony"]', '/templates/minimal-2bhk.jpg', FALSE),
('Traditional Family Home', 'A traditional 3-bedroom family home', 'house', 3000.00, 'sqft', 2, 3, 3, TRUE, TRUE, TRUE, FALSE, TRUE, 11.00, 'sloped', 'traditional', 'west', '["Terrace", "Garden"]', '/templates/traditional-3bhk.jpg', FALSE);

