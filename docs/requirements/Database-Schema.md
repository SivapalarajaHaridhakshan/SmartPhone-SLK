# SmartPhone-SLK – Database Schema

## 1. Database
PostgreSQL

## 2. Tables

### 2.1 USERS
Purpose: Stores buyer, seller and admin accounts.

- user_id: BIGINT, Primary Key
- full_name: VARCHAR(100), NOT NULL
- email: VARCHAR(150), UNIQUE, NOT NULL
- password_hash: TEXT, NOT NULL
- phone: VARCHAR(20)
- role: VARCHAR(20), NOT NULL
- created_at: TIMESTAMPTZ, DEFAULT NOW()

Roles: buyer, seller, admin.

### 2.2 SMARTPHONES
Purpose: Stores smartphone specifications.

- smartphone_id: BIGINT, Primary Key
- brand: VARCHAR(50), NOT NULL
- model: VARCHAR(100), NOT NULL
- ram_gb: INTEGER
- storage_gb: INTEGER

### 2.3 LISTINGS
Purpose: Stores used-smartphone advertisements.

- listing_id: BIGINT, Primary Key
- seller_id: BIGINT, Foreign Key REFERENCES USERS
- smartphone_id: BIGINT, Foreign Key REFERENCES SMARTPHONES
- asking_price: NUMERIC(12,2), NOT NULL
- condition: VARCHAR(30), NOT NULL
- description: TEXT
- location: VARCHAR(100), NOT NULL
- status: VARCHAR(20), NOT NULL
- created_at: TIMESTAMPTZ, DEFAULT NOW()

### 2.4 LISTING_IMAGES
Purpose: Stores listing image references.

- image_id: BIGINT, Primary Key
- listing_id: BIGINT, Foreign Key REFERENCES LISTINGS
- image_url: TEXT, NOT NULL

### 2.5 REPORTS
Purpose: Stores user reports.

- report_id: BIGINT, Primary Key
- user_id: BIGINT, Foreign Key REFERENCES USERS
- listing_id: BIGINT, Foreign Key REFERENCES LISTINGS
- reason: TEXT, NOT NULL
- status: VARCHAR(20), DEFAULT 'pending'
- created_at: TIMESTAMPTZ, DEFAULT NOW()

### 2.6 PRICE_PREDICTIONS
Purpose: Stores ML price estimation results.

- prediction_id: BIGINT, Primary Key
- listing_id: BIGINT, Foreign Key REFERENCES LISTINGS
- estimated_price: NUMERIC(12,2), NOT NULL
- model_version: VARCHAR(50), NOT NULL
- predicted_at: TIMESTAMPTZ, DEFAULT NOW()

## 3. Constraints
- User email must be unique.
- Required fields must not be NULL.
- Asking prices and estimated prices must be positive.
- RAM and storage values must be positive when provided.
- User roles must be buyer, seller or admin.
- Listing status must use approved values.
- Foreign keys must maintain valid relationships.

## 4. Database Design Principles
- Use primary keys for unique records.
- Use foreign keys for relationships.
- Avoid unnecessary duplicate information.
- Store passwords as secure hashes.
- Keep price prediction history.
- Use timestamps to track important records.