
-- ==========================================
-- SmartPhone-SLK Sample Data
-- ==========================================

-- 1. SAMPLE USERS
INSERT INTO users (full_name, email, password_hash, phone, role)
VALUES
('Test Seller One', 'seller1@example.com', 'DEMO_HASH_1', '0771234567', 'seller'),
('Test Seller Two', 'seller2@example.com', 'DEMO_HASH_2', '0711234567', 'seller'),
('Test Buyer', 'buyer@example.com', 'DEMO_HASH_3', '0751234567', 'buyer'),
('System Admin', 'admin@example.com', 'DEMO_HASH_4', '0761234567', 'admin');

-- 2. SAMPLE SMARTPHONES
INSERT INTO smartphones (brand, model, ram_gb, storage_gb)
VALUES
('Apple', 'iPhone 13', 4, 128),
('Apple', 'iPhone 14', 6, 128),
('Samsung', 'Galaxy S22', 8, 128),
('Samsung', 'Galaxy A54', 8, 256),
('Xiaomi', 'Redmi Note 12', 6, 128),
('Google', 'Pixel 7', 8, 128);

-- 3. SAMPLE LISTINGS
INSERT INTO listings
(seller_id, smartphone_id, asking_price, condition, description, location)
VALUES
(1, 1, 125000, 'Good', 'iPhone 13 in good condition.', 'Colombo'),
(1, 3, 145000, 'Like New', 'Samsung Galaxy S22, excellent condition.', 'Kandy'),
(2, 2, 165000, 'Good', 'iPhone 14 with original accessories.', 'Gampaha'),
(2, 4, 85000, 'Fair', 'Galaxy A54 with minor scratches.', 'Ratnapura'),
(1, 5, 45000, 'Like New', 'Redmi Note 12, well maintained.', 'Kurunegala');

-- 4. SAMPLE LISTING IMAGES
INSERT INTO listing_images (listing_id, image_url)
VALUES
(1, 'https://example.com/images/iphone13.jpg'),
(2, 'https://example.com/images/galaxy-s22.jpg'),
(3, 'https://example.com/images/iphone14.jpg'),
(4, 'https://example.com/images/galaxy-a54.jpg'),
(5, 'https://example.com/images/redmi-note12.jpg');

-- 5. SAMPLE REPORT
INSERT INTO reports (user_id, listing_id, reason)
VALUES
(3, 4, 'Demo report for testing');

-- ==========================================
-- END OF SAMPLE DATA
-- ==========================================
