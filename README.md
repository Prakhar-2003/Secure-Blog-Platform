📝 Secure Blog Platform

Public + Private + Social Feed

A production-ready full-stack blog platform built with NestJS, Prisma, PostgreSQL, and Next.js 15.

It includes authentication, protected dashboard, public feed, likes, comments, pagination, and proper backend architecture.

🚀 Live Demo

Frontend: (Vercel URL)

Backend: (Railway/Render URL)

🏗 Architecture Overview
Backend

NestJS (Modular Architecture)

Prisma ORM

PostgreSQL (Neon)

JWT Authentication

Route Guards

DTO validation

Pagination & optimized queries

Rate limiting

Structure:

Auth module

Blogs module

Prisma module

Guards & middleware separation

Frontend

Next.js 15 (App Router)

TypeScript

Protected routes

API abstraction pattern

Optimistic UI for likes

Pagination support

Clean reusable components

🔐 Authentication

Register

Login

Password hashing (bcrypt)

JWT-based authentication

Protected dashboard routes

Unauthorized access prevention

📝 Blog Management

Authenticated users can:

Create blog

Edit blog (inline editing)

Delete blog

Publish / Unpublish

Rules enforced:

Only blog owner can modify

Unique slug generation

Proper error handling

Proper status codes

🌍 Public Feed

GET /public/feed

Paginated

Sorted newest first

Includes:

Author info

Like count

Comment count

Publish date

Optimized Prisma query (no N+1)

Frontend includes:

Loading state

Empty state

Pagination controls

❤️ Like System

Authenticated users only

One like per user per blog

DB-level unique constraint

Optimistic UI updates

Returns updated like count

💬 Comment System

Add comment

View comments

Sorted newest first

Indexed by blogId

Author info included

No page reload

🗄 Database Modeling (Prisma)
User

id

email (unique)

passwordHash

createdAt

Blog

id

userId (relation)

title

slug (unique)

content

summary (nullable)

isPublished

createdAt

updatedAt

Like

id

userId

blogId

Unique (userId, blogId)

Comment

id

blogId

userId

content

createdAt

Indexed by blogId + createdAt

🔐 Security Practices

Password hashing (bcrypt)

JWT validation

Route guards

Input validation (DTOs)

Prevent duplicate likes

Prevent unauthorized edits

Proper status codes

API rate limiting

⚙ Setup Instructions
Backend
cd backend
npm install

Create .env:

DATABASE_URL=your_database_url
JWT_SECRET=your_secret

Then:

npx prisma migrate deploy
npm run start:dev
Frontend
cd frontend
npm install

Create .env.local:

NEXT_PUBLIC_API_URL=http://localhost:3000

Then:

npm run dev
📈 Scaling Strategy (1M Users)

To scale this platform:

Horizontal backend scaling (stateless JWT)

Database indexing & read replicas

Redis caching for feed

CDN for frontend assets

Background job queue for heavy tasks

Rate limiting & monitoring

Structured logging for observability

⚖ Tradeoffs

No refresh token implementation

No background job queue (async processing optional)

Basic structured logging

No Redis caching (future improvement)

🧠 Design Philosophy

Focus was placed on:

Clean architecture

Correctness over UI polish

Proper DB modeling

Security-first implementation

Scalable patterns