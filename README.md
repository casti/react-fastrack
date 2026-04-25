# React Beginner-to-Pro Workspace

Day 1 scaffold for your 30-day React track.

Track daily progress in [30-day-react-plan.md](C:\Michael Files\Pigster-PC\React\30-day-react-plan.md).

## Workspace Layout

- `apps/web` - React + Vite + TypeScript
- `apps/api` - Node + Express + TypeScript
- `packages/ui` - Shared UI package stub
- `packages/types` - Shared type definitions

## Quick Start

```bash
npm install
```

Terminal 1:

```bash
npm run dev:web
```

Terminal 2:

```bash
npm run dev:api
```

Or run both in one terminal:

```bash
npm run dev:all
```

Angular-style environment commands:

```bash
npm run dev:all:dev
npm run dev:all:prod
npm run build:dev
npm run build:prod
npm run start:api:dev
npm run start:api:prod
```

Web app: `http://localhost:5173`  
API health: `http://localhost:4000/health`  
API users: `http://localhost:4000/api/users`

## Useful Scripts

```bash
npm run typecheck
npm run build
npm run lint
```

## VS Code Debug (F5)

- Open this folder in VS Code
- Go to Run and Debug
- Select `Full Stack (F5)`
- Press `F5`

This starts:

- API debugger (`apps/api/src/index.ts`) on Node inspect
- Web dev server + Chrome debugger at `http://localhost:5173`

## Environment Config

Web env files:

- `apps/web/.env.development`
- `apps/web/.env.production`

API env files:

- `apps/api/.env.development`
- `apps/api/.env.production`

Current keys:

- Web: `VITE_API_BASE_URL`
- API: `PORT`, `CORS_ORIGIN`, `AUTH_TOKEN`, `DEMO_USER_EMAIL`, `DEMO_USER_PASSWORD`

Vite automatically uses `.env.development` in development mode and `.env.production` in production mode.
The API loads `.env.development` with `NODE_ENV=development` and `.env.production` with `NODE_ENV=production`.

## Authentication Demo

- Homepage (`/`) is public
- `/users` and `/todos` are protected by a route guard
- Login page: `/login`
- API login endpoint: `POST /api/auth/login`

## Day 1 Milestone Checklist

- Monorepo structure created
- React web app boots successfully
- API server boots successfully
- Shared `ui` and `types` package stubs created
- Root scripts run from repository root
# react-fastrack
