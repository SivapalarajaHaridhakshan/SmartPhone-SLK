
-- ==========================================
-- SmartPhone-SLK Database Testing Queries
-- ==========================================

-- 1. View all users
SELECT * FROM users;

-- 2. View all smartphones
SELECT * FROM smartphones;

-- 3. View all active listings
SELECT * FROM listings
WHERE status = 'active';

-- 4. View listings with smartphone and seller details
SELECT
    l.listing_id,
    u.full_name AS seller_name,
    s.brand,
    s.model,
    l.asking_price,
    l.condition,
    l.location
FROM listings l
JOIN users u ON l.seller_id = u.user_id
JOIN smartphones s ON l.smartphone_id = s.smartphone_id;

-- 5. View reported listings
SELECT
    r.report_id,
    l.listing_id,
    r.reason,
    r.status
FROM reports r
JOIN listings l ON r.listing_id = l.listing_id;

-- 6. Count available listings
SELECT COUNT(*) AS total_active_listings
FROM listings
WHERE status = 'active';

-- 7. Find smartphones under Rs. 100,000
SELECT
    s.brand,
    s.model,
    l.asking_price
FROM listings l
JOIN smartphones s ON l.smartphone_id = s.smartphone_id
WHERE l.asking_price < 100000
AND l.status = 'active';
