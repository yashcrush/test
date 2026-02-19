# Planzee - MERN Event Management Platform

Planzee is a production-ready MERN application for managing end-to-end events with authentication, participation workflows (active/waitlist), organizer analytics, and event review lifecycle support.

## Features

- JWT-based authentication with register/login/me.
- Role-aware participation flow (ATTENDEE, VOLUNTEER, ORGANIZER).
- Event state lifecycle with filterable listing and pagination.
- Capacity-aware waitlist with automatic promotion on leave.
- Completed-event attendee reviews with duplicate prevention.
- Organizer dashboard and participant visibility controls.
- React frontend with protected routes, Axios auth interceptor, modern responsive UI.

## Monorepo Structure

- `backend/`: Express + MongoDB API.
- `frontend/`: React + Vite client.

## Backend Architecture

```
backend/src
 ├── controllers/
 ├── routes/
 ├── models/
 ├── middlewares/
 ├── validations/
 ├── utils/
 └── server.js
```

## Local Setup

### 1) Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2) Configure environment variables

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Update values as needed.

### 3) Run development servers

In terminal 1:

```bash
cd backend
npm run dev
```

In terminal 2:

```bash
cd frontend
npm run dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`

## API Summary

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Events
- `POST /api/events`
- `PATCH /api/events/:id`
- `DELETE /api/events/:id`
- `GET /api/events?category=&type=&page=&limit=`
- `GET /api/events/:id`
- `GET /api/events/:id/participants`
- `GET /api/events/my/list`

### Participation
- `POST /api/participations/events/:id/join`
- `POST /api/participations/events/:id/volunteer`
- `DELETE /api/participations/events/:id/leave`
- `GET /api/participations/organizer/dashboard`

### Reviews
- `POST /api/events/:id/reviews`
- `GET /api/events/:id/reviews`
- `GET /api/reviews/pending`

## Production Notes

- Uses environment variables for configuration.
- Uses status-code based API errors and centralized error middleware.
- Uses Zod for body/params/query validation via universal `validate()` middleware.
- No controller-level validation logic.
- No console logs in code.
