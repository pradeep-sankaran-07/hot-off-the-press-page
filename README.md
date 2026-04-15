# Hot off the Press Page

A full-stack product roadmap and feedback page for GelatoConnect, featuring the Q4 2025 / Q1 2026 release roadmap with community upvoting, feedback submission, and early-access signup.

Originally prototyped on Replit.

## Tech stack

- **Frontend:** React 18 + TypeScript, Vite, Tailwind CSS, Radix UI, wouter (routing), TanStack Query
- **Backend:** Express.js + TypeScript
- **Database:** PostgreSQL (Neon serverless) via Drizzle ORM
- **Email:** SendGrid (optional)
- **Testing:** Playwright

## Project layout

```
client/           React frontend (Vite root)
server/           Express API + static serving
shared/           Types and Drizzle schema shared by client & server
admin/            Admin data-management scripts
attached_assets/  Feature screenshots referenced by the roadmap
public/           Static assets served by Express (favicons, hero video, etc.)
tests/            Playwright end-to-end tests
```

## Local development

**Prerequisites:** Node.js 20+, a Postgres connection string (Neon free tier works).

```bash
npm install
cp .env.example .env   # then fill in DATABASE_URL
npm run db:push        # sync Drizzle schema to your database
npm run dev            # starts Express + Vite on http://localhost:5000
```

## Build and run (production)

```bash
npm run build          # Vite builds client to dist/public; esbuild bundles server to dist/index.js
npm run start          # runs the production server
```

## Environment variables

| Name                 | Required | Description                                                              |
|----------------------|----------|--------------------------------------------------------------------------|
| `DATABASE_URL`       | Yes      | Postgres connection string (Neon or any Postgres host)                   |
| `ADMIN_PASSWORD`     | No       | Password for the admin dashboard. Set one — do not rely on defaults.     |
| `SENDGRID_API_KEY`   | No       | Enables email notifications on early-access / feedback events            |
| `SESSION_SECRET`     | No       | Overrides the default Express session secret                             |
| `NODE_ENV`           | No       | `development` or `production`                                            |

## Deployment

GitHub Pages can't run the Express backend, so this app needs a Node-capable host (Render, Railway, Fly.io, or Vercel with the API refactored to serverless).

Recommended: **Render**
- Build command: `npm install && npm run build`
- Start command: `npm run start`
- Set the env vars above
- Run `npm run db:push` once (manual job or Render shell) to sync the schema

## Scripts

| Script            | What it does                                  |
|-------------------|-----------------------------------------------|
| `npm run dev`     | Dev server (Vite + Express with HMR)          |
| `npm run build`   | Production build (client + server)            |
| `npm run start`   | Runs the production build                     |
| `npm run check`   | TypeScript type-check                         |
| `npm run db:push` | Pushes Drizzle schema to the database         |

See `ROADMAP_EDITING_GUIDE.md` and `ROADMAP_EXPORT_GUIDE.md` for managing roadmap content via CSV.
