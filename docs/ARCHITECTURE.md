# IT Asset Tracker — System Architecture

## 1. Introduction

The IT Asset Tracker is a full-stack web application designed to manage organizational IT assets, categories, staff accounts, and asset assignments.

The system follows a layered backend architecture and separates the frontend, backend, and database into distinct components.

## 2. High-Level Architecture

The application consists of three primary components:

1. **Frontend:** React application responsible for the user interface and user interactions.
2. **Backend:** Spring Boot REST API responsible for business logic, authentication, authorization, and data processing.
3. **Database:** PostgreSQL responsible for persistent storage.

### Request Flow

```text
User
 |
 v
React Frontend
 |
 | HTTP requests
 v
Spring Boot REST API
 |
 +---- Controllers
 |
 +---- Services
 |
 +---- Repositories
 |
 v
PostgreSQL Database
```

The backend validates requests, applies business rules, communicates with PostgreSQL, and returns appropriate HTTP responses.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Frontend build tool | Vite |
| Frontend language | JavaScript |
| Styling | CSS |
| Backend language | Java 25 |
| Backend framework | Spring Boot 3.5.3 |
| Security | Spring Security |
| Persistence | Spring Data JPA |
| Database | PostgreSQL 16 |
| Build tool | Maven |
| Containerization | Docker |
| Service orchestration | Docker Compose |

## 4. Project Directory Structure

```text
it-asset-tracker/
|
+-- backend/
|   +-- src/
|   |   +-- main/
|   |   |   +-- java/
|   |   |   +-- resources/
|   |   +-- test/
|   +-- .mvn/
|   +-- Dockerfile
|   +-- mvnw
|   +-- mvnw.cmd
|   +-- pom.xml
|
+-- frontend/
|   +-- src/
|   +-- public/
|   +-- package.json
|   +-- vite.config.js
|
+-- docs/
|   +-- ARCHITECTURE.md
|
+-- compose.yml
+-- .env.example
+-- .gitignore
+-- README.md
```

## 5. Backend Package Architecture

The backend uses a layered architecture.

Base package:

`com.example.it_asset_tracker`

### 5.1 Config

Package: `config`

Contains application configuration classes.

- `AdminBootstrap`: Initializes the configured administrator account.
- `OpenApiConfig`: Configures API documentation.
- `SecurityConfig`: Configures authentication, authorization, CSRF, and CORS.

### 5.2 Controller

Package: `controller`

Handles incoming HTTP requests and returns API responses.

- `AuthController`
- `AssetController`
- `CategoryController`
- `UserController`

Controllers delegate business operations to service classes.

### 5.3 DTO

Package: `dto`

Contains Data Transfer Objects used to transfer validated request data and response data between the frontend and backend.

Subpackages:

- `asset`
- `auth`
- `category`
- `user`

DTOs help separate external API contracts from internal database entities.

### 5.4 Entity

Package: `entity`

Contains JPA entities representing database tables.

- `AppUser`
- `Asset`
- `Category`

### 5.5 Enums

Package: `enums`

Defines fixed application values.

User roles:

- `ADMIN`
- `STAFF`

Asset statuses:

- `AVAILABLE`
- `ASSIGNED`
- `MAINTENANCE`

### 5.6 Repository

Package: `repository`

Provides database access through Spring Data JPA.

- `AppUserRepository`
- `AssetRepository`

### 5.7 Service

Package: `service`

Contains business logic.

- `AuthService`
- `AssetService`
- `CategoryService`
- `StaffService`
- `LoginResult`

### 5.8 Exception

Contains `GlobalExceptionHandler`, which centralizes application exception handling and API error responses.

## 6. Database Architecture

The application uses PostgreSQL with JPA entity mapping.

### 6.1 AppUser

Database table: `users`

| Field | Description |
|---|---|
| id | Primary key |
| username | Unique username |
| password | Stored password hash |
| role | ADMIN or STAFF |
| active | Account activation status |

Username is required and unique.

### 6.2 Category

Database table: `categories`

| Field | Description |
|---|---|
| id | Primary key |
| name | Unique category name |

Each category can be associated with multiple assets.

### 6.3 Asset

Database table: `assets`

| Field | Description |
|---|---|
| id | Primary key |
| name | Asset name |
| serialNumber | Unique asset serial number |
| status | Current asset status |
| category_id | Required category reference |
| assigned_to | Optional user reference |
| createdAt | Asset creation timestamp |

### 6.4 Entity Relationships

**Category and Asset**

- One category can have multiple assets.
- Every asset must belong to one category.
- The relationship is implemented using `@ManyToOne` in the Asset entity.

**AppUser and Asset**

- One user can be assigned multiple assets.
- An asset can be assigned to one user or remain unassigned.
- The relationship is implemented using an optional `@ManyToOne` in the Asset entity.

The corresponding foreign keys are:

- `assets.category_id` references `categories.id`.
- `assets.assigned_to` references `users.id`.

## 7. Asset Lifecycle

The application defines three asset statuses:

| Status | Meaning |
|---|---|
| AVAILABLE | Asset is available for assignment |
| ASSIGNED | Asset has been assigned to a user |
| MAINTENANCE | Asset is under maintenance |

The assignment operation associates an asset with a user and changes its status to `ASSIGNED`.

The return operation removes the assigned user and changes the asset status to `AVAILABLE`.

The `MAINTENANCE` status represents assets that require maintenance.

## 8. Authentication and Authorization

The application uses Spring Security and JWT-based authentication.

The authentication flow uses secure cookies:

1. The user submits login credentials.
2. The backend validates the credentials.
3. The backend issues a JWT.
4. The JWT is stored in an HttpOnly authentication cookie.
5. The frontend sends subsequent requests with credentials.
6. The backend validates the token and applies authorization rules.

CSRF protection is enabled for state-changing requests.

The application defines two roles:

- `ADMIN`: Administrative access.
- `STAFF`: Staff-level access.

Access restrictions are enforced by the backend, not only by the frontend.

## 9. Deployment Architecture

Docker Compose manages the backend and database services.

| Service | Technology | Host Port |
|---|---|---|
| app | Spring Boot | 8083 |
| postgres | PostgreSQL 16 | 5434 |

The backend connects to PostgreSQL using the internal Docker service hostname.

PostgreSQL data is stored in a named Docker volume to persist across container recreation.

The React development server runs separately on port 5173 during development.

## 10. Testing

The backend includes automated tests executed through Maven.

Current verified result:

- Tests run: 27
- Failures: 0
- Errors: 0
- Skipped: 0

The frontend uses ESLint for code-quality checks.

## 11. Architecture Benefits

The layered architecture provides:

- Separation of responsibilities.
- Easier testing and maintenance.
- Reusable business logic.
- Clear separation between API models and database entities.
- Centralized security and exception handling.
- Independent frontend and backend development.
- Containerized backend and database deployment.

## 12. Future Improvements

Potential improvements include:

- Asset maintenance history.
- Asset assignment history and audit logs.
- Automated database migration management.
- Production deployment configuration.
- Expanded integration and frontend tests.
- Monitoring, logging, and backup procedures.
