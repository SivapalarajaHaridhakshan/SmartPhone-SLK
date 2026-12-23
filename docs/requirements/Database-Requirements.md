# SmartPhone-SLK – Database Requirements

## 1. Database Management System
PostgreSQL

## 2. Database Purpose
The database stores and manages user accounts, smartphone information, marketplace listings, images, reports and price prediction history.

## 3. Main Data Categories

### Users
- User ID
- Full Name
- Email
- Password Hash
- Phone Number
- User Role
- Created Date

### Smartphones
- Smartphone ID
- Brand
- Model
- RAM
- Storage

### Listings
- Listing ID
- Seller ID
- Smartphone ID
- Asking Price
- Condition
- Description
- Location
- Listing Status
- Created Date

### Listing Images
- Image ID
- Listing ID
- Image URL

### Reports
- Report ID
- User ID
- Listing ID
- Report Reason
- Report Status
- Created Date

### Price Predictions
- Prediction ID
- Listing ID
- Estimated Price
- Model Version
- Prediction Date

## 4. Database Requirements
- Store user information securely.
- Store passwords as secure hashes, never plain text.
- Connect sellers with their listings.
- Connect listings with smartphone specifications.
- Support multiple images per listing.
- Store reports submitted by users.
- Maintain price prediction history.
- Use primary keys and foreign keys.
- Prevent invalid and inconsistent data.

## 5. Database Rules
- Each user has a unique email address.
- A user can create multiple listings.
- Each listing belongs to one seller.
- A smartphone model can appear in multiple listings.
- A listing can have multiple images.
- A listing can receive multiple reports.
- Price predictions are stored with their model version.

## 6. Future Database Enhancements
- Saved smartphones
- Listing reviews
- Price history
- Seller verification records
- Transaction records