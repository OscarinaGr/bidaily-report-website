# Reporting System (React + Vite)

A lightweight accountability web app for logging progress reports and viewing team activity. Built with React, Vite, and Supabase.

## 🚀 Purpose

This project is designed as a minimal MVP for small groups to:

- Log in securely
- Submit daily/bi-daily progress reports
- View reports from other users
- Build consistent accountability through visibility

No complexity. No distractions. Just reporting.

---

## 🧱 Tech Stack

- React (Vite)
- Supabase (Auth + Database)
- JavaScript (no TypeScript for MVP)
- CSS Modules / basic styling

---

## 🔐 Authentication

Uses Supabase Auth:

- Email
- Password

No OAuth, no extra providers.

---

## 🗄️ Database Schema

### `profiles`

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | FK → auth.users.id |
| username | text | Display name |
| role | text | `admin` or `member` |

---

### `goals`

| Column | Type |
|--------|------|
| id | uuid |
| name | text |

Example goals:
- Study
- Coding
- Fitness
- Reading

---

### `report_entries`

| Column | Type |
|--------|------|
| id | uuid |
| user_id | uuid |
| goal_id | uuid |
| content | text |
| created_at | timestamp |

---

📌 Future Improvements
Reporting streaks
Notifications
Grouping by period UI
Role-based admin panel
Analytics dashboard

🏁 Getting Started
npm install
npm run dev

Make sure to configure your Supabase keys in:

src/lib/supabaseClient.js
