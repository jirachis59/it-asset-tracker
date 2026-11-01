# IT Asset Tracker API Documentation

## 1. Overview

The IT Asset Tracker backend provides REST APIs for authentication, asset management, category management, and staff account management.

**Base URL (local development):**

`http://localhost:8083`

**API format:** JSON

**Authentication:** JWT stored in an HttpOnly cookie.

## 2. Authentication and Security

### Authentication flow

1. Request a CSRF token using `GET /api/auth/csrf`.
2. Submit login credentials using `POST /api/auth/login`.
3. The server sets an HttpOnly `ACCESS_TOKEN` cookie.
4. The browser sends the cookie automatically with subsequent requests.
5. For state-changing requests, send the CSRF token in the `X-XSRF-TOKEN` header.
6. Log out using `POST /api/auth/logout`.

The backend also supports the Authorization Bearer header for Swagger and transition testing.

### User roles

| Role | Description |
|---|---|
| ADMIN | Manages assets, categories, and staff accounts. |
| STAFF | Views assets and their assigned assets. |

## 3. Authentication Endpoints

### GET /api/auth/csrf

Retrieves a CSRF token.

**Access:** Public

**Success response:** `200 OK`

Example:

```json
{
  "token": "csrf-token-value"
}
```

The server also sets the `XSRF-TOKEN` cookie.

### POST /api/auth/register

Registers an account.

**Access:** Public

**Request body:**

```json
{
  "username": "staff01",
  "password": "StrongPassword123"
}
```

Validation:
- Username: 3–50 characters.
- Password: 12–72 characters.

**Success response:** `201 Created`

### POST /api/auth/login

Authenticates a user.

**Access:** Public

**Request body:**

```json
{
  "username": "admin",
  "password": "StrongPassword123"
}
```

**Success response:** `200 OK`

Example:

```json
{
  "tokenType": "Bearer",
  "expiresIn": 3600,
  "username": "admin",
  "role": "ADMIN"
}
```

The JWT is delivered through the HttpOnly `ACCESS_TOKEN` cookie, not in the JSON response.

### POST /api/auth/logout

Clears the authentication and CSRF cookies.

**Access:** Authenticated

**Success response:** `204 No Content`

## 4. Asset Management Endpoints

### GET /api/assets

Retrieves all assets.

**Access:** ADMIN, STAFF

Optional query parameter:

`status`

Supported values:
- AVAILABLE
- ASSIGNED
- MAINTENANCE

Example:

`GET /api/assets?status=AVAILABLE`

**Success response:** `200 OK`

### GET /api/assets/{id}

Retrieves an asset by its ID.

**Access:** ADMIN, STAFF

Example:

`GET /api/assets/1`

**Success response:** `200 OK`

### POST /api/assets

Creates a new asset.

**Access:** ADMIN

**Request body:**

```json
{
  "name": "Dell Laptop",
  "serialNumber": "DELL-2026-001",
  "categoryId": 1
}
```

**Success response:** `201 Created`

### GET /api/assets/my-assets

Retrieves assets assigned to the authenticated user.

**Access:** ADMIN, STAFF

**Success response:** `200 OK`

### PATCH /api/assets/{id}/assign/{userId}

Assigns an available asset to a staff member.

**Access:** ADMIN

Example:

`PATCH /api/assets/1/assign/2`

**Success response:** `200 OK`

### PATCH /api/assets/{id}/return

Returns an assigned asset.

**Access:** ADMIN

Example:

`PATCH /api/assets/1/return`

**Success response:** `200 OK`

### DELETE /api/assets/{id}

Deletes an asset.

**Access:** ADMIN

Example:

`DELETE /api/assets/1`

**Success response:** `204 No Content`

## 5. Category Management Endpoints

### GET /api/categories

Retrieves all asset categories.

**Access:** ADMIN, STAFF

**Success response:** `200 OK`

### POST /api/categories

Creates a new category.

**Access:** ADMIN

**Request body:**

```json
{
  "name": "Laptops"
}
```

Category name must not be blank and must not exceed 100 characters.

**Success response:** `201 Created`

## 6. Staff Management Endpoints

All endpoints under `/api/users` require the ADMIN role.

### GET /api/users

Retrieves staff accounts.

Optional query parameter:

`search`

Example:

`GET /api/users?search=staff`

**Success response:** `200 OK`

### GET /api/users/active

Retrieves active staff accounts.

**Success response:** `200 OK`

### GET /api/users/{id}

Retrieves one staff account.

Example:

`GET /api/users/2`

**Success response:** `200 OK`

### POST /api/users

Creates a staff account.

**Request body:**

```json
{
  "username": "staff02",
  "password": "StrongPassword123"
}
```

Validation:
- Username: 3–50 characters.
- Password: 12–72 characters.

**Success response:** `201 Created`

### PUT /api/users/{id}

Updates a staff username.

**Request body:**

```json
{
  "username": "updated_staff"
}
```

**Success response:** `200 OK`

### PUT /api/users/{id}/password

Resets a staff password.

**Request body:**

```json
{
  "newPassword": "NewStrongPassword123"
}
```

**Success response:** `200 OK`

### PATCH /api/users/{id}/status

Activates or deactivates a staff account.

**Access:** ADMIN

**Success response:** `200 OK`

## 7. Response and Error Handling

The API uses standard HTTP response status codes.

| Status | Meaning |
|---|---|
| 200 | Request completed successfully. |
| 201 | Resource created successfully. |
| 204 | Request completed without a response body. |
| 400 | Invalid request or validation failure. |
| 401 | Authentication required or invalid. |
| 403 | Authenticated user does not have permission. |
| 404 | Requested resource not found. |

Security errors use a JSON response containing timestamp, status, error, message, and path.

## 8. Data Validation

The API uses Jakarta Bean Validation for request validation.

Examples:
- Required fields cannot be blank.
- Asset names cannot exceed 150 characters.
- Serial numbers cannot exceed 100 characters.
- Category names cannot exceed 100 characters.
- Usernames must be between 3 and 50 characters.
- Passwords must be between 12 and 72 characters.

## 9. API Documentation Interface

The backend includes OpenAPI/Swagger documentation.

Local development URL:

`http://localhost:8083/swagger-ui/index.html`

Swagger can be used to explore endpoints and test API requests.

## 10. Security Notes

- JWT authentication.
- HttpOnly authentication cookie.
- CSRF protection.
- BCrypt password hashing.
- Role-based authorization.
- Stateless security configuration.
- Environment-based JWT secret configuration.
- CORS restricted to configured frontend development origins.

For production deployment, cookie security settings and allowed frontend origins must be configured for the production environment.