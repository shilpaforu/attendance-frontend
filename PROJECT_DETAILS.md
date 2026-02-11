# Attendance Management System

## Tech Stack
- Frontend: Vue 3 + TypeScript + Pinia + Tailwind CSS 4
- Backend: FastAPI + Python + SQLAlchemy

## Database
- PostgreSQL running on Docker
- Start command: `docker start <container_name>`

## Commands
- Database: `docker start <container_name>` or `docker-compose up -d`
- Backend: `uvicorn app.main:app --reload`
- Frontend: `npm run dev`

## Project Structure
```
attendance-backend/
├── app/
│   ├── main.py
│   ├── database.py
│   └── routes/
│       ├── auth.py
│       ├── users.py
│       ├── attendance.py
│       ├── leaves.py
│       └── payslips.py

attendance-frontend/
├── src/
│   ├── stores/auth.ts
│   ├── services/api.ts
│   ├── views/
│   └── router/
```

## Commands
- Backend: `uvicorn app.main:app --reload`
- Frontend: `npm run dev`

## API Endpoints
- POST /api/auth/login (form data: username, password)
- GET /api/users/me
- GET /api/attendance
- GET /api/leaves

## Current Status
- ✅ Backend API complete
- ✅ Login page designed
- ✅ Auth store working
- ⏳ Need: Router setup, Dashboard UI, Logout button

## Last Session Notes
- Fixed 422 error by changing login to send form data instead of JSON
- OAuth2 expects 'username' field, not 'email'
# 1. Start database
docker start attendance_db

# 2. Start backend
cd attendance-backend
uvicorn app.main:app --reload

# 3. Start frontend
cd attendance-frontend
npm run dev