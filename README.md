MGNREGA Dashboard - Full-stack scaffold (mock data)
---------------------------------------------------

What you get:
- backend/  : Express backend serving simple mock API endpoints
- frontend/ : React frontend (Create-React-App style) that fetches from the backend
- Instructions to run locally and to switch to a real API

Run locally (Windows CMD):
1) Start backend
   cd backend
   npm install
   npm start

   Backend runs on port 5000 and serves:
   GET /api/districts         -> list of districts
   GET /api/districts/:code   -> district performance summary

2) Start frontend
   cd ../frontend
   npm install
   npm start

   Frontend runs on port 3000 and will request API from:
   http://localhost:5000/api by default.
   If your backend is on another URL, set REACT_APP_API_URL environment variable before `npm start`.

Notes:
- This scaffold uses mock sample data located at backend/src/data/districts.json
- To connect to data.gov.in API: update frontend to point to REACT_APP_API_URL and/or replace backend data loading logic to fetch and cache from the real API.
- The frontend is deliberately minimal (no Tailwind) to keep install simple.

If you want:
- I can add code to fetch and cache real data from data.gov.in in the backend (with fallback).
- Or prepare a single-command script to install + run both services.
