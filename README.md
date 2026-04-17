# User Service API

## 🚀 Stack

* Node.js
* Express
* Prisma ORM
* PostgreSQL
* JWT Auth

## ⚙️ Setup

```bash
npm install
npx prisma migrate dev
npm run dev
```

## 🔐 Auth

### Register

POST /auth/register

### Login

POST /auth/login

## 👤 Users

### Get user

GET /users/:id

### Get all users (ADMIN)

GET /users

### Block user

PATCH /users/:id/block

## 🔑 Authorization

Use header:

Authorization: Bearer TOKEN

## 📌 Notes

* Passwords are hashed using bcrypt
* Role-based access control implemented
* JWT authentication used
