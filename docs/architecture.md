# Architecture

## Overview

The application follows a simple layered architecture to keep the code clean and maintainable.

```
Frontend (Next.js)
        │
        ▼
API Services
        │
        ▼
Express Routes
        │
        ▼
Controllers
        │
        ▼
Services
        │
        ▼
Repositories
        │
        ▼
Prisma ORM
        │
        ▼
MySQL Database
```

---

## Frontend

The frontend is built using Next.js and TypeScript.

Responsibilities:

- Display employee data
- Employee CRUD operations
- Dashboard
- Analytics
- Search and filtering
- Calling backend APIs

---

## Backend

The backend is built using Express.js.

The project follows a layered architecture.

### Routes

Receive HTTP requests and forward them to controllers.

### Controllers

Handle request and response.

### Services

Contain business logic.

### Repositories

Interact with the database using Prisma.

### Database

SQLite is used as the relational database.

Prisma ORM is used to communicate with the database.

---

## Why this architecture?

- Easy to understand
- Separation of concerns
- Easy to maintain
- Easy to test
- Scalable for future features