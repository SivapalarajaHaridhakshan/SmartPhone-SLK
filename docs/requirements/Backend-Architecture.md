# SmartPhone-SLK – Backend Architecture

## 1. Introduction

The backend manages the business logic, user authentication, database operations and communication between the frontend and machine learning service.

## 2. Technology Stack

- Runtime: Node.js
- Framework: Express.js
- Database: PostgreSQL 19
- Database Library: node-postgres (pg)
- Authentication: JSON Web Tokens (JWT)
- Password Security: bcrypt
- Machine Learning: Python and Scikit-learn
- API Format: REST API
- Data Format: JSON

## 3. Backend Architecture

The backend follows a layered architecture.

### Presentation Layer
- React frontend
- Sends HTTP requests to the backend.
- Displays API responses to users.

### API Layer
- Express.js routes.
- Handles incoming API requests.
- Validates request data.

### Business Logic Layer
- Manages user operations.
- Handles smartphone listings.
- Processes price estimation requests.
- Applies marketplace business rules.

### Data Access Layer
- Communicates with PostgreSQL.
- Executes database queries.
- Retrieves and updates records.

### Machine Learning Layer
- Python ML service.
- Loads the trained price prediction model.
- Predicts smartphone resale prices.
- Returns prediction results to the backend.

## 4. Main Backend Modules

1. Authentication Module
2. User Management Module
3. Smartphone Management Module
4. Listing Management Module
5. Search and Filter Module
6. Price Estimation Module
7. Reports Management Module
8. Admin Management Module

## 5. Authentication and Authorization

- Users can register and log in.
- Passwords are stored as secure hashes.
- JWT is used for authenticated requests.
- Role-based access control supports buyers, sellers and admins.
- Sellers can manage their own listings.
- Admins can manage users, listings and reports.

## 6. Database Communication

The Express backend connects to PostgreSQL using the `pg` library and a connection pool.

Database credentials will be stored in environment variables rather than directly in source code.

## 7. Machine Learning Communication

The Node.js backend communicates with a separate Python API service.

The Python service:
- Receives smartphone specifications and condition information.
- Loads the trained Scikit-learn model.
- Predicts an estimated resale price.
- Returns the result as JSON.

## 8. Security Considerations

- Password hashing.
- JWT authentication.
- Role-based authorization.
- Input validation.
- SQL injection prevention using parameterized queries.
- Environment variable protection.
- Proper error handling.

## 9. Conclusion

This architecture separates the frontend, backend, database and machine learning components. It supports maintainability, testing and future expansion of SmartPhone-SLK.