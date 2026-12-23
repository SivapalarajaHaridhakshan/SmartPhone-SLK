# SmartPhone-SLK – REST API Endpoint Design

## 1. Introduction

This document defines the REST API endpoints used by the SmartPhone-SLK application.

The backend uses Node.js and Express.js. APIs communicate with the React frontend using HTTP requests and JSON responses.

Base URL (development):

`http://localhost:5000/api`

## 2. Authentication APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | /auth/register | Register a new user | Public |
| POST | /auth/login | Log in to the system | Public |
| GET | /auth/me | Get current user details | Authenticated |

## 3. User APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | /users/profile | View own profile | Authenticated |
| PUT | /users/profile | Update own profile | Authenticated |
| GET | /users | View all users | Admin |
| PATCH | /users/:id/status | Update user status | Admin |

## 4. Smartphone APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | /smartphones | View smartphone catalogue | Public |
| GET | /smartphones/:id | View smartphone details | Public |
| POST | /smartphones | Add smartphone model | Admin |

## 5. Listing APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | /listings | Browse active listings | Public |
| GET | /listings/:id | View listing details | Public |
| POST | /listings | Create a listing | Seller |
| PUT | /listings/:id | Update own listing | Seller |
| PATCH | /listings/:id/status | Update listing status | Seller / Admin |
| DELETE | /listings/:id | Remove own listing | Seller / Admin |

Note: Listing removal should use a safe soft-delete approach where possible, rather than permanently deleting important records.

## 6. Search and Filter APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | /listings?brand=Apple | Filter by brand | Public |
| GET | /listings?minPrice=50000&maxPrice=150000 | Filter by price | Public |
| GET | /listings?condition=Good | Filter by condition | Public |
| GET | /listings?location=Colombo | Filter by location | Public |
| GET | /listings?search=iPhone | Search smartphones | Public |

Multiple filters can be combined in one request.

## 7. Listing Image APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | /listings/:id/images | Add listing images | Seller |
| DELETE | /listings/:id/images/:imageId | Remove an image | Listing owner / Admin |

## 8. Price Estimation APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | /price-estimation/predict | Predict resale price | Authenticated |
| GET | /price-estimation/:listingId | View saved prediction | Authenticated |

The prediction service uses smartphone specifications and condition information to estimate a possible resale price.

Predictions are estimates, not guaranteed market prices.

## 9. Reports APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | /reports | Report a listing | Authenticated |
| GET | /reports | View all reports | Admin |
| PATCH | /reports/:id/status | Update report status | Admin |

## 10. Admin APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | /admin/dashboard | View dashboard statistics | Admin |
| GET | /admin/listings | Manage marketplace listings | Admin |
| GET | /admin/users | Manage user accounts | Admin |

## 11. HTTP Status Codes

- 200 – Request successful.
- 201 – Resource created successfully.
- 400 – Invalid request.
- 401 – Authentication required.
- 403 – Permission denied.
- 404 – Resource not found.
- 500 – Internal server error.

## 12. Security Rules

- Validate all incoming requests.
- Require authentication for protected endpoints.
- Apply role-based access control.
- Verify listing ownership before seller updates.
- Use parameterized SQL queries.
- Never return password hashes in API responses.

## 13. Conclusion

The API design separates the frontend and backend responsibilities. It provides the main operations required for user authentication, smartphone listings, searching, reporting, administration and machine learning price estimation.