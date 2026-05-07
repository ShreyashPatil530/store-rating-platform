# Store Rating Platform

A production-ready fullstack web application for rating stores, featuring Role-Based Access Control (RBAC), modern UI/UX, and a robust NestJS backend.

## Tech Stack

- **Frontend**: React, Vite, TypeScript, TailwindCSS, Zustand, React Hook Form, Zod, Sonner.
- **Backend**: NestJS, Prisma ORM, PostgreSQL, JWT Auth, PassportJS, bcrypt.
- **Database**: PostgreSQL (Prisma).

## Prerequisites

- Node.js (v18+)
- PostgreSQL Database

## Setup Instructions

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Copy `.env` from the template provided.
   - Update `DATABASE_URL` with your PostgreSQL connection string.
4. Run migrations and generate Prisma client:
   ```bash
   npx prisma migrate dev --name init
   ```
5. Seed the database (creates admin user):
   ```bash
   npm run seed
   ```
6. Start the server:
   ```bash
   npm run start:dev
   ```

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Create `.env` from `.env.example`.
4. Start the development server:
   ```bash
   npm run dev
   ```

## Default Credentials

- **Admin**: `admin@storerate.com` / `Admin@123`

## Architecture

- **RBAC**: Three roles (ADMIN, USER, STORE_OWNER) with specific permissions.
- **Security**: JWT authentication with password hashing using bcrypt.
- **Validation**: Strict validation using Zod on the frontend and class-validator on the backend.
- **UI**: Modern SaaS-style dashboard using TailwindCSS and Lucide icons.

## Deployment

- **Frontend**: Connect your GitHub repo to Vercel. Set `VITE_API_URL` to your backend URL.
- **Backend**: Deploy to Render or Railway. Set environment variables (`DATABASE_URL`, `JWT_SECRET`, `PORT`).
- **Database**: Use Neon PostgreSQL for a managed database.
