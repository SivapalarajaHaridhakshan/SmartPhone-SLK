# SmartPhone-SLK – Authentication and Authorization Design

## 1. Introduction

Authentication verifies the identity of users, while authorization controls what users are allowed to access.

SmartPhone-SLK uses secure authentication and role-based access control.

## 2. User Roles

### Buyer
- Register and log in.
- Browse smartphones.
- Search and filter listings.
- View smartphone details.
- Contact sellers.
- Request resale price estimates.
- Report suspicious listings.

### Seller
- Register and log in.
- Create smartphone listings.
- Upload listing images.
- Edit and manage own listings.
- Mark listings as sold.
- Request resale price estimates.

### Admin
- Access the admin dashboard.
- View and manage user accounts.
- Review and manage listings.
- Review user reports.
- Remove inappropriate listings.

## 3. Authentication Technology

- Password hashing: bcrypt
- Authentication: JSON Web Token (JWT)
- Backend: Node.js and Express.js
- Database: PostgreSQL

## 4. User Registration Process

1. User enters registration details.
2. Backend validates the information.
3. Backend checks whether the email already exists.
4. Password is hashed using bcrypt.
5. User information is saved in PostgreSQL.
6. Registration confirmation is returned.

## 5. User Login Process

1. User enters email and password.
2. Backend searches for the account.
3. bcrypt compares the entered password with the stored hash.
4. Backend generates a JWT if the credentials are valid.
5. Frontend receives the authentication response.
6. User accesses authorized features.

## 6. JWT Authentication

JWT is used to identify authenticated users.

The backend validates the token before allowing access to protected API endpoints.

Tokens must have an expiry time and should be stored and transmitted securely.

## 7. Role-Based Access Control

The system uses three roles:

- buyer
- seller
- admin

Access permissions are checked by backend middleware.

A seller can only update or remove their own listings. Admin permissions are restricted to authorized administrators.

## 8. Security Requirements

- Store passwords as bcrypt hashes.
- Never store plain-text passwords.
- Validate user input.
- Use secure JWT configuration.
- Protect private API endpoints.
- Apply role-based authorization.
- Prevent unauthorized listing modifications.
- Use environment variables for secret keys.
- Avoid exposing sensitive information in API responses.

## 9. Account Management

Users can update their own profile information.

Admin users can manage accounts according to system permissions.

Account suspension and deactivation should prevent access to restricted features.

## 10. Conclusion

This authentication and authorization design provides secure access to SmartPhone-SLK and separates the permissions of buyers, sellers and administrators.