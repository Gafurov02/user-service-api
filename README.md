# User Service API

A REST API project for user account management, authentication and role-based access control.

## Features

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Retrieve an individual user
- Admin-protected user listing
- Administrative user blocking

## Tech stack

- Node.js
- Express
- Prisma ORM
- PostgreSQL
- JSON Web Tokens (JWT)
- bcrypt

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register an account |
| POST | `/auth/login` | Authenticate and receive a token |
| GET | `/users/:id` | Retrieve a user |
| GET | `/users` | List users (ADMIN) |
| PATCH | `/users/:id/block` | Block a user |

Protected endpoints expect a bearer token:

```http
Authorization: Bearer YOUR_TOKEN
```

## Getting started

Install dependencies:

```bash
npm install
```

Apply database migrations:

```bash
npx prisma migrate dev
```

Start the development server using the project's configured script:

```bash
npm run dev
```

Configure the PostgreSQL connection string and JWT settings in your local environment file according to the Prisma and application configuration.

Never commit database passwords, JWT secrets or other credentials.

## Project focus

This project demonstrates core backend concepts: REST API design, token-based authentication, password hashing and role-based authorization. Review the implementation and environment configuration before using it in production.
