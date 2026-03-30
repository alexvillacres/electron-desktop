# Electron App Starter

A starter template for building desktop apps with Electron Forge, Vite, React, Tailwind CSS v4, and Drizzle ORM.

## Included

- Electron Forge with Vite-based main, preload, and renderer builds
- React 19 renderer
- Tailwind CSS v4 via the official Vite plugin
- Drizzle ORM with Drizzle Kit
- libSQL / Turso-ready database setup
- A small preload bridge example for safe renderer access to main-process data

## Stack

- Electron
- Electron Forge
- Vite
- React
- Tailwind CSS
- Drizzle ORM
- libSQL / Turso
- TypeScript

## Getting Started

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Environment Variables

Copy `.env.example` to `.env` and update the values for your project.

```env
DATABASE_URL=file:./local.db
DATABASE_AUTH_TOKEN=
```

Notes:

- `file:./local.db` works well for local development.
- For Turso or another remote libSQL database, use your remote database URL and set `DATABASE_AUTH_TOKEN`.

## Scripts

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm db:generate
pnpm db:migrate
pnpm db:push
pnpm db:studio
pnpm package
pnpm make
```

## Database Notes

- Drizzle config lives in `drizzle.config.ts`
- Schema lives in `src/db/schema.ts`
- DB client setup lives in `src/db/client.ts`
- Generated SQL migrations live in `drizzle/`

The starter automatically uses `sqlite` mode for local file databases and `turso` mode for remote libSQL URLs.

## Starter Cleanup Checklist

When you create a new app from this starter, update:

- `package.json` app metadata
- the window title and app copy
- the sample schema in `src/db/schema.ts`
- the starter UI in `src/app.tsx`
- this README with project-specific information

## Package Manager

This repo is configured for `pnpm`.

Using `npm start` may still work, but `pnpm dev` and `pnpm start` are the intended commands.
