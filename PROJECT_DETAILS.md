# Attendance Management System

## Tech Stack
- Frontend: Vue 3 + TypeScript + Pinia + Tailwind CSS 4
- Backend: FastAPI + Python + SQLAlchemy
- Database: PostgreSQL on Docker (container: attendance_db)

## Commands (in order)
1. Database: `docker start attendance_db`
2. Backend: `cd attendance-backend && uvicorn app.main:app --reload`
3. Frontend: `cd attendance-frontend && npm run dev`

## GitHub Repos
- https://github.com/YOUR_USERNAME/attendance-management

## Project Structure
attendance-backend/
├── app/
│   ├── main.py
│   ├── database.py
│   └── routes/ (auth, users, attendance, leaves, payslips)

attendance-frontend/
├── src/
│   ├── stores/auth.ts
│   ├── services/api.ts
│   └── views/

## API Notes
- Login uses form data (not JSON)
- OAuth2 expects 'username' field, not 'email'

## Current Status
- ✅ Backend API complete
- ✅ Database on Docker
- ✅ Login page designed
- ✅ Auth store working
- ✅ Pushed to GitHub
- ✅ Router setup with auth guards
- ✅ Home page with login redirect
- ✅ Dashboard page (basic)
- ⏳ Next: Dashboard UI, Attendance/Leaves/Payslips routes