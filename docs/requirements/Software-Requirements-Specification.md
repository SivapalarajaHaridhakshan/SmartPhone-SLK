# SmartPhone-SLK – Software Requirements Specification (SRS)

## 1. Introduction

### 1.1 Purpose

This document defines the functional and non-functional requirements of SmartPhone-SLK, an intelligent used-smartphone marketplace for Sri Lanka.

### 1.2 System Overview

SmartPhone-SLK connects smartphone buyers and sellers through an online marketplace. It also provides Machine Learning-based resale price estimation to support better pricing decisions.

### 1.3 User Roles

- **Buyer:** Searches for smartphones, views listings and contacts sellers.
- **Seller:** Creates, updates and manages smartphone listings.
- **Admin:** Manages users, listings and reported content.

---

## 2. Functional Requirements

Functional requirements describe what the system must do.

### FR-01: User Registration
The system shall allow new users to create an account.

### FR-02: User Authentication
The system shall allow registered users to log in and log out securely.

### FR-03: User Profile Management
The system shall allow users to view and update their profile information.

### FR-04: Browse Smartphones
The system shall allow buyers to browse available used-smartphone listings.

### FR-05: Search Smartphones
The system shall allow buyers to search smartphones by brand, model and keywords.

### FR-06: Filter Smartphones
The system shall allow buyers to filter listings by:
- Brand
- Price range
- Condition
- Storage capacity
- Location

### FR-07: View Smartphone Details
The system shall display smartphone specifications, condition information, price, seller details and images.

### FR-08: Manage Listings
The system shall allow sellers to create, edit and delete their own smartphone listings.

### FR-09: Contact Sellers
The system shall allow buyers to contact sellers directly through available phone or WhatsApp contact options.

### FR-10: Resale Price Estimation
The system shall estimate a smartphone's resale price using a Machine Learning model and relevant phone information.

### FR-11: Price Fairness Insights
The system shall compare a listing price with an estimated market price and provide pricing insights.

### FR-12: Report Listings
The system shall allow users to report suspicious or inappropriate listings.

### FR-13: Admin Management
The system shall allow administrators to manage users, listings and reported content.

---

## 3. Non-Functional Requirements

Non-functional requirements describe how well the system should work.

### NFR-01: Security
The system shall protect user accounts and prevent unauthorized access.

### NFR-02: Performance
The system should respond to normal user requests within an acceptable time.

### NFR-03: Usability
The interface should be simple and understandable for users with different levels of technical knowledge.

### NFR-04: Reliability
The system should handle errors without unnecessarily losing user data.

### NFR-05: Responsiveness
The website should work on desktops, tablets and mobile devices.

### NFR-06: Maintainability
The code should be organized into understandable and reusable modules.

### NFR-07: Scalability
The system architecture should support future increases in users and smartphone listings.

### NFR-08: Data Accuracy
The price estimation feature should be evaluated using suitable testing data and performance metrics.

---

## 4. Business Rules

1. Only authenticated sellers can publish smartphone listings.
2. Sellers can edit or delete only their own listings.
3. Buyers can browse publicly available listings.
4. Buyers and sellers arrange payment and delivery directly.
5. Price predictions are estimates, not guaranteed selling prices.
6. Administrators can review reported listings and take appropriate action.
7. Smartphone condition information must be clearly identified as seller-provided unless independently verified.

---

## 5. System Constraints

1. The initial version will not include online payment processing.
2. The initial version will not provide built-in buyer-seller chat.
3. Physical smartphone inspection will not be provided by the platform.
4. Price estimation depends on the availability and quality of suitable training data.
5. The system will initially focus on the Sri Lankan used-smartphone market.

---

## 6. Future Enhancements

- Online payment integration.
- Built-in buyer-seller messaging.
- Verified smartphone inspection.
- Smartphone price history and market trends.
- Advanced recommendation system.
- Suspicious listing detection using Machine Learning.

---

## 7. Acceptance Criteria

The initial system will be considered functionally complete when:

1. Users can register and log in.
2. Sellers can create and manage listings.
3. Buyers can search, filter and view smartphones.
4. Buyers can contact sellers.
5. Administrators can manage users and listings.
6. The price estimation feature can generate predictions when suitable data is available.
7. The system passes its planned functional and security tests.
