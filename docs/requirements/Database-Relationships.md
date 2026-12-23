# SmartPhone-SLK – Database Relationships

## 1. Overview
SmartPhone-SLK uses PostgreSQL relational database relationships to connect users, smartphones, listings, images, reports and price predictions.

## 2. Relationships

### 2.1 USERS and LISTINGS
Relationship: One-to-Many

One seller can create multiple smartphone listings. Each listing belongs to one seller.

Foreign Key:
- listings.seller_id → users.user_id

### 2.2 SMARTPHONES and LISTINGS
Relationship: One-to-Many

One smartphone model can appear in multiple marketplace listings. Each listing refers to one smartphone model.

Foreign Key:
- listings.smartphone_id → smartphones.smartphone_id

### 2.3 LISTINGS and LISTING_IMAGES
Relationship: One-to-Many

One listing can contain multiple smartphone images. Each image belongs to one listing.

Foreign Key:
- listing_images.listing_id → listings.listing_id

### 2.4 USERS and REPORTS
Relationship: One-to-Many

One user can submit multiple reports. Each report is submitted by one user.

Foreign Key:
- reports.user_id → users.user_id

### 2.5 LISTINGS and REPORTS
Relationship: One-to-Many

One listing can receive multiple reports. Each report refers to one listing.

Foreign Key:
- reports.listing_id → listings.listing_id

### 2.6 LISTINGS and PRICE_PREDICTIONS
Relationship: One-to-Many

One listing can have multiple price predictions over time. Each prediction belongs to one listing.

Foreign Key:
- price_predictions.listing_id → listings.listing_id

## 3. Relationship Summary

| Parent Table | Child Table | Relationship |
|---|---|---|
| USERS | LISTINGS | One-to-Many |
| SMARTPHONES | LISTINGS | One-to-Many |
| LISTINGS | LISTING_IMAGES | One-to-Many |
| USERS | REPORTS | One-to-Many |
| LISTINGS | REPORTS | One-to-Many |
| LISTINGS | PRICE_PREDICTIONS | One-to-Many |

## 4. Database Integrity Rules
- Every listing must have a valid seller.
- Every listing must reference an existing smartphone model.
- Every listing image must reference an existing listing.
- Every report must reference a valid user and listing.
- Every price prediction must reference an existing listing.
- Foreign keys maintain relationships between tables.
- Deletion rules must protect important records and history.

## 5. Conclusion
These relationships provide a structured database design for the SmartPhone-SLK marketplace and support future intelligent features.