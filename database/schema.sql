
-- ==========================================
-- SmartPhone-SLK Database Schema
-- PostgreSQL 19
-- ==========================================

-- 1. USERS TABLE
CREATE TABLE users (
    user_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(20) NOT NULL DEFAULT 'buyer'
        CHECK (role IN ('buyer', 'seller', 'admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. SMARTPHONES TABLE
CREATE TABLE smartphones (
    smartphone_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    brand VARCHAR(50) NOT NULL,
    model VARCHAR(100) NOT NULL,
    ram_gb INTEGER CHECK (ram_gb > 0),
    storage_gb INTEGER CHECK (storage_gb > 0)
);

-- 3. LISTINGS TABLE
CREATE TABLE listings (
    listing_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    seller_id BIGINT NOT NULL
        REFERENCES users(user_id) ON DELETE RESTRICT,
    smartphone_id BIGINT NOT NULL
        REFERENCES smartphones(smartphone_id) ON DELETE RESTRICT,
    asking_price NUMERIC(12,2) NOT NULL
        CHECK (asking_price > 0),
    condition VARCHAR(30) NOT NULL
        CHECK (condition IN ('Like New', 'Good', 'Fair', 'Poor')),
    description TEXT,
    location VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'sold', 'removed', 'pending')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. LISTING IMAGES TABLE
CREATE TABLE listing_images (
    image_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    listing_id BIGINT NOT NULL
        REFERENCES listings(listing_id) ON DELETE CASCADE,
    image_url TEXT NOT NULL
);

-- 5. REPORTS TABLE
CREATE TABLE reports (
    report_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL
        REFERENCES users(user_id) ON DELETE RESTRICT,
    listing_id BIGINT NOT NULL
        REFERENCES listings(listing_id) ON DELETE RESTRICT,
    reason TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'reviewed', 'resolved', 'rejected')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. PRICE PREDICTIONS TABLE
CREATE TABLE price_predictions (
    prediction_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    listing_id BIGINT NOT NULL
        REFERENCES listings(listing_id) ON DELETE RESTRICT,
    estimated_price NUMERIC(12,2) NOT NULL
        CHECK (estimated_price > 0),
    model_version VARCHAR(50) NOT NULL,
    predicted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==========================================
-- INDEXES
-- ==========================================

CREATE INDEX idx_listings_seller ON listings(seller_id);
CREATE INDEX idx_listings_smartphone ON listings(smartphone_id);
CREATE INDEX idx_listings_status ON listings(status);
CREATE INDEX idx_listings_price ON listings(asking_price);
CREATE INDEX idx_listing_images_listing ON listing_images(listing_id);
CREATE INDEX idx_reports_listing ON reports(listing_id);
CREATE INDEX idx_price_predictions_listing ON price_predictions(listing_id);
