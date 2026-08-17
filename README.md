# Clinic Wait Time App

A mobile-first web app that lets patients check a clinic's current estimated
wait time instantly, with no login. Single screen, no scrolling required.

## Project Structure

```
clinic-wait-time/
├── server/     # Node.js + Express + MongoDB REST API
└── client/     # React frontend
```

## Prerequisites

- Node.js 18+
- A running MongoDB instance (local or Atlas)

## 1. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env if your MongoDB URI or port differs from the defaults
npm install
npm run seed      # populates sample clinics covering every test scenario
npm start         # or `npm run dev` with nodemon for auto-reload
```

The seed script prints the `_id` of each sample clinic it creates. Copy the
one you want to test against.

Server runs at: `http://localhost:5000`
Health check: `GET http://localhost:5000/api/health`

## 2. Frontend Setup

```bash
cd client
cp .env.example .env
# Set REACT_APP_CLINIC_ID to one of the _id values printed by the seed script
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

## API

### `GET /api/wait-time/:clinicId`

Response:
```json
{
  "clinicName": "Downtown Urgent Care",
  "clinicStatus": "open",   // "open" | "closed" | "no-data"
  "waitMinutes": 25,         // number or null
  "asOf": "2026-08-17T10:32:00.000Z"
}
```

## Manually Testing Each Acceptance Scenario

The seed script creates one clinic per scenario:

| Clinic (from seed output) | Expected UI |
|---|---|
| "Open Clinic - 25 Minute Wait (Test 1)" | "25 minutes" |
| "Closed Clinic (Test 3)" | "Clinic Closed" |
| "Open Clinic - No Data (Test 4)" | "Wait time currently unavailable" |
| "Open Clinic - Zero Wait (Test 5)" | "0 minutes" |

For **test 6** (API failure), stop the backend server while the frontend is
running and reload the page (or set an invalid `REACT_APP_CLINIC_ID` /
`REACT_APP_API_BASE_URL`) — the app will show the error state with a Retry
button instead of a blank screen.

For **test 2** (no horizontal scroll), open the app in a mobile viewport
(e.g., Chrome DevTools device toolbar at 320px width) and confirm no
horizontal scrollbar appears.

## Notes on Scope

Per the requirements, this app intentionally excludes: authentication, user
accounts, payments, notifications, multi-clinic selection UI, and admin
dashboards. Wait-time data is updated directly in MongoDB (e.g., via a
script or database tool) rather than through an in-app admin interface.
