# eVoucher Dashboard

A simple fullstack dashboard application to manage vouchers and display barcodes, built with SolidStart, TailwindCSS, and Prisma (PostgreSQL).

## Features
- **Admin Dashboard**: Secure login for admins to manage vouchers.
- **Voucher Generation**: Input a voucher code and URL slug to generate a unique voucher.
- **Public Barcode Page**: View the generated barcode publicly at `/voucher/[slug]`.
- **Database**: PostgreSQL with Prisma ORM.

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment variables:**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   *Update `DATABASE_URL` in `.env` to point to your local PostgreSQL instance.*
   *Update `SESSION_SECRET` with a secure random string (at least 32 characters).*

3. **Database Migration & Seeding:**
   Run the Prisma migration to create tables in your PostgreSQL database:
   ```bash
   npx prisma migrate dev --name init
   ```
   This will also automatically run the seed script (`prisma/seed.ts`) which creates the default admin user:
   - **Username**: admin
   - **Password**: admin123

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## Admin Access
- Navigate to `http://localhost:3000/login`
- Login with the credentials seeded above.
- After logging in, you will be redirected to `/dashboard` to manage your vouchers.

## Tech Stack
- **SolidStart**: Frontend framework
- **TailwindCSS**: Styling
- **Prisma**: ORM
- **PostgreSQL**: Database
- **JsBarcode**: Barcode generation
- **bcryptjs**: Password hashing
- **jsonwebtoken**: Session handling
