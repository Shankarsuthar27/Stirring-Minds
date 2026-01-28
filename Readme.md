# PerkPulse – Startup Benefits Platform

PerkPulse is a simple full-stack web application built for early-stage startup founders and indie hackers.  
The idea is to help startups access premium SaaS tools (cloud, marketing, analytics, productivity) that are usually expensive in the early phase.

Some deals are public, while some are locked and require user verification.  
The project focuses on **clean flow, clear authorization rules, and high-quality UI interactions**, not on feature overload.

---

## Why this project

Early-stage startups often struggle with tool costs. Many platforms offer startup benefits, but the experience is often cluttered or unclear.

This project tries to solve:
- Clear visibility of available deals
- Transparent eligibility for locked deals
- Simple claiming flow
- A dashboard that clearly shows claim status

---

## Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (for animations and transitions)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- REST APIs
- JWT-based authentication

> No GraphQL, Firebase, Supabase, or serverless abstractions were used.

---

## High-level Application Flow

1. User registers or logs in
2. User browses available deals
3. Locked deals clearly show eligibility requirements
4. User claims an eligible deal
5. Claimed deals appear in the dashboard with status tracking

The goal was to keep the flow obvious and predictable for users.

---

## Authentication & Authorization

### Authentication
- JWT is used for authentication
- Token is issued on login/register
- Token is stored on the client and sent via `Authorization: Bearer <token>`

### Authorization Rules
- Only authenticated users can claim deals
- Locked deals **cannot** be claimed by unverified users
- Backend strictly enforces these rules (frontend only reflects the state)

---

## Claiming a Deal – Internal Logic

When a user clicks **Claim Deal**:

1. Frontend sends the request with JWT
2. Backend verifies the token
3. Backend loads:
   - User (to check `isVerified`)
   - Deal (to check `accessLevel`)
4. If the deal is locked and the user is not verified:
   - Request is rejected with `403 Forbidden`
5. If allowed:
   - A claim is created with status `pending`
6. Duplicate claims are prevented using a compound database index

This keeps the business logic centralized and reliable.

---

## Frontend and Backend Interaction

The frontend communicates with the backend using REST APIs.

### Pages → APIs mapping

| Page | API Used |
|-----|---------|
| Landing Page | — |
| Deals Listing | `GET /api/deals` |
| Deal Detail | `GET /api/deals/:id` |
| Claim Deal | `POST /api/claims` |
| Dashboard | `GET /api/auth/me`, `GET /api/claims/me` |
| Login/Register | `POST /api/auth/login`, `POST /api/auth/register` |

All protected requests include the JWT token.

---

## UI & Animation Decisions

Animations were added deliberately, not decoratively.

### Implemented
- Page transitions between routes
- Hover and tap feedback on buttons
- Smooth card and layout transitions
- Skeleton loaders while data is loading

### Optional high-value interaction
- Interactive tilt effect on deal cards to add depth and polish

The intent was to make the UI feel like a real SaaS product without overusing motion.

---

## Project Structure

### Backend
```txt
backend/
  src/
    models/
    controllers/
    routes/
    middleware/
    utils/
