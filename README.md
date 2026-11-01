# IT Asset Tracker

A full-stack web application for managing organizational IT assets, staff accounts, and asset assignments.

## 1. Project Overview

The IT Asset Tracker provides a centralized system for managing IT equipment throughout its lifecycle. Administrators can manage assets and categories, register staff members, assign assets, and track returns.

The application uses a React frontend, a Spring Boot REST API, and PostgreSQL for persistent data storage.

## 2. Technology Stack

### Backend
- Java 25
- Spring Boot 3.5.3
- Spring Security
- Spring Data JPA
- Maven
- PostgreSQL 16
- JWT-based authentication using secure cookies

### Frontend
- React
- Vite
- JavaScript
- CSS

### Infrastructure and Tools
- Docker
- Docker Compose
- Git and GitHub

## 3. Main Features

- User authentication and logout
- Role-based access control (ADMIN and STAFF)
- Asset management
- Category management
- Staff account management
- Asset assignment to staff members
- Asset return management
- Asset status tracking
- Input validation and error handling

## 4. Project Structure

```text
it-asset-tracker/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   └── test/
│   ├── .mvn/
│   ├── Dockerfile
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── docs/
├── compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## 5. Prerequisites

Install the following tools before running the application:

- Java Development Kit (JDK) 25
- Node.js and npm
- Docker Desktop
- Git

## 6. Configuration

Create a local environment file in the project root:

```powershell
Copy-Item .env.example .env
```

Update `.env` with your own secure credentials.

Never commit `.env` or expose its secrets.

## 7. Running the Application with Docker

From the project root:

```powershell
docker compose up -d --build
```

Check the running services:

```powershell
docker compose ps
```

View backend logs:

```powershell
docker compose logs -f app
```

### Application URLs

| Component | URL |
|---|---|
| Frontend development server | http://localhost:5173 |
| Backend API | http://localhost:8083 |
| PostgreSQL | localhost:5434 |

The PostgreSQL database is persisted using a Docker named volume.

## 8. Running the Backend Separately

Open PowerShell and navigate to the backend directory:

```powershell
cd backend
```

Run the automated tests:

```powershell
.\mvnw.cmd test
```

## 9. Running the Frontend Separately

Open another terminal:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm.cmd install
```

Start the development server:

```powershell
npm.cmd run dev
```

Open http://localhost:5173 in your browser.

## 10. Testing

The backend includes automated tests covering application functionality and security.

Run:

```powershell
cd backend
.\mvnw.cmd test
```

The frontend uses ESLint for code-quality checks:

```powershell
cd frontend
npm.cmd run lint
```

## 11. Security

The application includes:

- Authentication and role-based authorization
- Secure, HttpOnly authentication cookies
- CSRF protection for state-changing requests
- Password hashing
- Server-side input validation
- Environment-based configuration for secrets

## 12. Development Status

The backend and frontend have been developed and integrated.

The backend currently has 27 passing automated tests. Docker Compose is configured to run the application and PostgreSQL database.

Further integration testing, documentation, and final deployment preparation remain part of the project development process.

## 13. License

This project is developed for an IT asset management system project. Add a license here if the project is distributed under a specific license.
