# Todo App

## Project Overview

A simple todo application built with React Router v7 and deployed on Cloudflare Workers.

## Tech Stack

- **Framework**: React Router v7 (framework mode)
- **Runtime**: Cloudflare Workers
- **Database**: Cloudflare D1 (SQLite)
- **ORM**: Drizzle ORM
- **Build Tool**: Vite + Cloudflare Vite Plugin
- **Testing**: Vitest (unit), Playwright (E2E)
- **Language**: TypeScript

## Project Structure

```
app/
├── routes/           # React Router route modules
├── components/       # Reusable UI components
├── lib/              # Utilities and helpers
└── db/               # Database client and queries
database/
├── schema.ts         # Drizzle schema definitions
└── migrations/       # SQL migration files
tests/
├── unit/             # Vitest unit tests
└── e2e/              # Playwright E2E tests
```

## Commands

```bash
# Development
pnpm dev              # Start dev server with Wrangler

# Database
pnpm db:generate      # Generate migration from schema changes
pnpm db:migrate       # Apply migrations to local D1
pnpm db:migrate:prod  # Apply migrations to production D1
pnpm db:studio        # Open Drizzle Studio

# Testing
pnpm test             # Run Vitest unit tests
pnpm test:e2e         # Run Playwright E2E tests
pnpm test:e2e:ui      # Run Playwright with UI

# Build & Deploy
pnpm build            # Build for production
pnpm typecheck        # Run TypeScript type checking
pnpm deploy           # Deploy to Cloudflare Workers
```

## Code Standards

- Use TypeScript with strict mode enabled
- Use ES modules (import/export), not CommonJS
- Use `function` declarations for components, not arrow functions
- Prefer named exports over default exports
- Use Drizzle query builder, not raw SQL

## Testing Guidelines

- Unit tests: Place in `tests/unit/` with `.test.ts` suffix
- E2E tests: Place in `tests/e2e/` with `.spec.ts` suffix
- Run `pnpm test` after modifying business logic
- Run `pnpm test:e2e` after modifying UI components or routes

## Cloudflare D1 Notes

- Local development uses `.wrangler/state/` for SQLite files
- Access D1 via `context.cloudflare.env.DB` in loaders/actions
- Always run `pnpm db:migrate` after pulling schema changes
- IMPORTANT: D1 does not support all SQLite features (e.g., no `PRAGMA foreign_keys`)

## Development Workflow

- Run typecheck and lint after completing tasks and be sure they ALWAYS pass

## React Router v7 Patterns

- Use `loader` for data fetching (runs on server)
- Use `action` for mutations (form submissions)
- Use `useLoaderData()` to access loader data in components
- Use `useFetcher()` for non-navigating mutations
- IMPORTANT: Loaders and actions run in Workers environment, not browser

## Environment Variables

- Local: `.dev.vars` (git-ignored)
- Production: Set via Cloudflare dashboard or `wrangler secret put`
- IMPORTANT: Never commit secrets to repository
