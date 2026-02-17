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
- ✅ Button component (src/components/ui/Button.vue)
- ⏳ Next: TextInput, PasswordInput, Select, Alert components

## Primary Colors:
  - Orange: #ea580c (orange-600)
  - Yellow: #eab308 (yellow-500)
  - Red accent: #dc2626 (red-500)

Backgrounds:
  - Page: gradient from-orange-100 via-yellow-200 to-red-100
  - Input bg: gradient from-orange-50 to-red-50
  - Card: white/95 with backdrop-blur

Borders:
  - Default: border-orange-200
  - Focus: border-yellow-400

Text:
  - Label: text-orange-700
  - Input: text-orange-900
  - Subtle: text-orange-600/70

Focus Ring:
  - ring-yellow-500

Radius:
  - Inputs: rounded-xl (12px)
  - Cards: rounded-3xl (24px)
  - Buttons: rounded-xl (12px)