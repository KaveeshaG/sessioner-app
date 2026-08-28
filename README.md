# Sessioner

A full-stack session registration system — students browse and register for
sessions, admins manage sessions and capacity. Built as a teaching example of
backend design done right: REST API design, relational schema design, JWT
auth, and defense-in-depth security.

## Stack

- **Backend**: Node.js, TypeScript, Express, Prisma ORM, SQLite
- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Auth**: JWT (jsonwebtoken + bcryptjs)
- **Validation**: Zod
- **Testing**: Jest + Supertest

## Project structure

```
sessioner-app/
├── backend/     # Express API (port 3001)
├── frontend/    # Next.js app (port 3000)
└── docker-compose.yml
```

## Data model

Three tables: `users`, `sessions`, and `registrations` (the join table linking
a user to a session, unique on `[user_id, session_id]` so a student can't
double-register).

## API

Base path: `/api/v1`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | — | Create an account |
| POST | `/auth/login` | — | Log in, get a JWT |
| GET | `/auth/me` | student | Current user |
| GET | `/sessions` | — | List sessions |
| GET | `/sessions/:id` | — | Session detail |
| POST | `/sessions` | admin | Create a session |
| PUT | `/sessions/:id` | admin | Update a session |
| GET | `/registrations/me` | student | My registrations |
| POST | `/registrations` | student | Register for a session |
| DELETE | `/registrations/:id` | student | Cancel a registration |
| GET | `/registrations/session/:sessionId` | admin | A session's registrations |
| GET | `/admin/users` | admin | List users |
| PATCH | `/admin/users/:id/role` | admin | Change a user's role |

`GET /health` (no `/api/v1` prefix) reports service status.

## Getting started

### Backend

```bash
cd backend
cp .env.example .env      # then set a real JWT_SECRET (32+ random chars)
npm install
npm run db:migrate
npm run dev                # http://localhost:3001
```

### Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev                # http://localhost:3000
```

### Docker (both services)

```bash
docker compose up --build
```

Set a real `JWT_SECRET` in `docker-compose.yml` (or override via env) before
running anywhere beyond your own machine — the committed value is a
placeholder, not a usable secret.

## Security notes

- Passwords are hashed with bcrypt, never stored or returned in plaintext.
- JWT secret and database URL are read from environment variables only —
  never hardcoded. `.env` / `.env.local` are gitignored; only the
  `.example` templates are committed.
- All inputs are validated with Zod before touching business logic.
- Rate limiting is applied globally and more strictly on the auth routes.
- Admin routes require both authentication (`requireAuth`) and role
  authorization (`requireAdmin`), in that order.

## Testing

```bash
cd backend
npm test
npm run test:coverage
```
