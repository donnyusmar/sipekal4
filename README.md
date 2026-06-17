# SIPEKAL (Sistem Pelaporan Kerusakan Alat)

A full-stack application for medical equipment damage reporting built with Vite (React) and Neon (PostgreSQL).

## Tech Stack
- **Frontend**: Vite + React + Tailwind CSS + Lucide React
- **Backend**: Netlify Functions
- **Database**: PostgreSQL on Neon.com with Drizzle ORM

## Getting Started

1. Clone the repository
2. Install dependencies:
   `npm install`
3. Set up environment variables. Create a `.env` file with your Neon DB connection:
   `DATABASE_URL=postgresql://[user]:[password]@[neon-hostname]/[dbname]?sslmode=require`
4. Push database schema:
   `npx drizzle-kit push`
5. Run the development server (which will also run Netlify Functions locally on port 8888):
   `npm start` or `npx netlify dev`

## Design Reference
- [LOGIN.png](./LOGIN.png)
- [DASHBOARD (ADMIN).png](./DASHBOARD%20(ADMIN).png)
