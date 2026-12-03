# Uniflow — University Announcement System

A React + Vite frontend prototype based on the supplied 19-page UniFlow Figma PDF. It implements the three portal roles represented in the design: Student, Teacher and Admin.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Demo login
Password for all demo accounts: `demo123`

| Role | Username |
|---|---|
| Admin | `admin@university.edu` |
| Teacher | `teacher@university.edu` |
| Student | `student@university.edu` |

The demo data and session are stored in browser localStorage. This is a frontend prototype; authentication, persistence, email delivery, admission review and database operations must be connected to a backend before production use.

## Build
```bash
npm run build
```
