
### README.md
```md
# SkillForge — Frontend

React + TypeScript frontend for SkillForge (Learning Tracker). This project expects a backend at `VITE_API_BASE` (default http://localhost:4242/api) implementing the API contract described below.

## Run locally
1. Install deps: `npm install`
2. Start dev server: `npm run dev` (runs on http://localhost:3000)
3. Set env: `VITE_API_BASE` if your backend uses a different host

## API Contract (Backend you will implement)

Base URL: `http://localhost:4242/api`

### POST /auth/register
Request: `{ "email": "a@b.com", "password": "pass" }`
Response: `{ "token": "JWT...", "user": { id, email } }`

### POST /auth/login
Request: `{ "email": "a@b.com", "password": "pass" }`
Response: `{ "token": "JWT...", "user": { id, email } }`

### GET /skills
Headers: `Authorization: Bearer <JWT>`
Response: `{ "skills": [ { id, title, description, progress } ] }`

### POST /skills
Body: `{ "title": "Node.js", "description": "..." }`
Response: `{ "skill": { ... } }`

### GET /skills/:id
Response: `{ "skill": { ... }, "logs": [ { id, note, percent, createdAt } ] }`

### POST /skills/:id/progress
Body: `{ "note": "Did a tutorial", "percent": 5 }`
Response: `{ "log": { ... }, "skill": { ... updated } }`

Authentication: JWT Bearer tokens. Backend should return 401 when token missing/invalid.

## Next steps for backend
- Implement users, skills, progress models in Postgres + Prisma
- Implement auth (bcrypt + JWT)
- Implement endpoints above, including validation (Zod recommended)
- Add CORS and cookie handling if you want to store tokens in httpOnly cookies
