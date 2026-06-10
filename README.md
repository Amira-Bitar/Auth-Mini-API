# Auth Mini API

A minimal Express.js + MongoDB project built to practice **Authentication**, **Authorization**, **JWT in cookies**, **Argon2 password hashing**, **role middleware**, **rate limiting**, **XSS protection**, and **express-validator**.

This project is intentionally small. It does **not** include refresh tokens, OAuth, email verification, password reset, or any business domain such as products, orders, books, carts, or payments.

## Lecture Mapping

### Lecture 23 — Authentication & Authorization

Concepts demonstrated:

- Authentication vs authorization
- JWT creation and verification
- Protecting routes with authentication middleware
- Returning the current user from a protected route

Files involved: 

- src/models/User.js 
- src/controllers/auth.controller.js 
- src/middlewares/auth.js 
- src/utils/jwtService.js

### Lecture 24 — Auth Middleware, Role Middleware, Cookies & Rate Limiting

Concepts demonstrated:

- Authentication middleware that reads the JWT from cookies
- Verifying the token and attaching the user to `req.user`
- Authorization middleware for role-based access control
- Cookie parsing with `cookie-parser`
- Secure cookie settings such as `httpOnly`, `secure`, and `sameSite`
- Rate limiting on auth routes
- Stricter rate limiting on login attempts

Files involved: 

- app.js 
- src/middlewares/auth.js 
- src/middlewares/limiter.js 
- src/utils/cookiesService.js

### Lecture 25 — XSS Protection & Validation

Concepts demonstrated:

- XSS sanitization middleware
- Request validation using `express-validator`
- Validation error handling
- Validating request body and route parameters
- Input sanitization before validation
- Password hashing with Argon2
- Password verification on login

Files involved: 

- src/middlewares/validate.js
- src/middlewares/xss.js
- src/validation/authvalidate.js
- src/utils/PasswordService.js

## Environment Variables


```env
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin123
PORT=3000
MONGODB_URI=mongodb://localhost:27017/AuthMiniAPI
HOST=127.0.0.1
JWT_SECRET=mySuperSecret
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

## Installation

```seek admin data into the DB
npm run seed-admin
```

Start the server:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

---

## API Base Paths

- Auth routes: `/api/v1/auth`
- Protected user routes: `/api/v1/me`
- Protected admin routes: `/api/v1/admin`

---

## Auth Routes

### 1) Signup

```http
POST /api/v1/auth/signup
```

#### Body

```json
{
  "name": "lama",
  "email": "lama@example.com",
  "password": "Password123!"
}
```

#### Success Response

```json
{
    "message": "User registered successfully",
    "user": {
        "name": "lama",
        "email": "lama@test.com",
        "role": "user",
        "_id": "6a292dc7749255f1f5e5863e",
        "createdAt": "2026-06-10T09:26:31.574Z",
        "updatedAt": "2026-06-10T09:26:31.574Z",
        "__v": 0
    }
}
```

#### Notes

- `name`, `email`, and `password` are validated with `express-validator`.
- Password is hashed with Argon2 before save.
- Password is not returned in the response.

---

### 2) Login

```http
POST /api/v1/auth/login
```

#### Body

```json
{
  "email": "lama@example.com",
  "password": "Password123!"
}
```

#### Success Response

```json
{
    "message": "User logged in successfully",
    "user": {
        "_id": "6a292978dbc2931247650e89",
        "name": "lama",
        "email": "lama@test.com",
        "role": "user",
        "createdAt": "2026-06-10T09:08:08.415Z",
        "updatedAt": "2026-06-10T09:08:08.415Z",
        "__v": 0
    }
}
```

#### Notes

- Password is verified with `argon2.verify()`.
- JWT is stored in an **HTTP-only cookie**.
- The token is not required to be returned in JSON.

---

### 3) Logout

```http
POST /api/v1/auth/logout
```

#### Success Response

```json
{
  "message": "Logged out successfully"
}
```

#### Notes

- Clears the auth cookie.

---

### 4) Profile

```http
GET /api/v1/auth/profile
```

#### Protection

- Requires a valid auth cookie.

#### Success Response

```json
{
    "data": {
        "_id": "6a292978dbc2931247650e89",
        "name": "lama",
        "email": "lama@test.com",
        "role": "user",
        "createdAt": "2026-06-10T09:08:08.415Z",
        "updatedAt": "2026-06-10T09:08:08.415Z",
        "__v": 0
    }
}
```

---

## Protected Routes

### User-accessible routes

These routes are available to both `user` and `admin` roles.

#### 1) Welcome

```http
GET /api/v1/me/welcome
```

#### Response

```json
{
    "message": "Welcome lama"
}
```

---

#### 2) Account Summary

```http
GET /api/v1/me/account-summary
```

#### Response

```json
{
    "summary": {
        "id": "6a292978dbc2931247650e89",
        "email": "lama@test.com",
        "role": "user",
        "joinedAt": "2026-06-10T09:08:08.415Z"
    }
}
```

---

### Admin-only routes

These routes require `admin` role.

#### 3) Admin Overview

```http
GET /api/v1/admin/overview
```

#### Response

```json
{
    "overview": {
        "users": 4,
        "admins": 1,
        "total": 5
    }
}
```

---

#### 4) List Users

```http
GET /api/v1/admin/users
```

#### Response

```json
{
    "results": 5,
    "users": [
        {
            "_id": "6a291cc0dc3ac069ac878f5a",
            "name": "Admin",
            "email": "admin@example.com",
            "role": "admin",
            "createdAt": "2026-06-10T08:13:52.289Z",
            "updatedAt": "2026-06-10T08:13:52.289Z",
            "__v": 0
        },
        {
            "_id": "6a291e2e80aba04ccd040ccb",
            "name": "lama",
            "email": "lama@test.com",
            "role": "user",
            "createdAt": "2026-06-10T08:19:58.422Z",
            "updatedAt": "2026-06-10T08:19:58.422Z",
            "__v": 0
        },]
}
```

#### Notes

- Passwords must never be returned.
- Only safe user fields should be included.

---

#### 5) Delete User

```http
DELETE /api/v1/admin/users/:id
```

#### Response

{
    "message": "User deleted successfully"
}

#### Example

```http
DELETE /api/v1/admin/users/66c123456789abcdef123456
```

---

## Role Access Matrix

| Route | User | Admin |
|---|---:|---:|
| `GET /api/v1/me/welcome` | ✅ | ✅ |
| `GET /api/v1/me/account-summary` | ✅ | ✅ |
| `GET /api/v1/admin/overview` | ❌ | ✅ |
| `GET /api/v1/admin/users` | ❌ | ✅ |
| `DELETE /api/v1/admin/users/:id` | ❌ | ✅ |

Expected behavior:

- **user** → `200` on `/me/*` routes and `403` on `/admin/*` routes
- **admin** → `200` on all five protected routes

---