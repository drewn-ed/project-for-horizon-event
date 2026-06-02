# Current Task

## Active Phase

Phase 1 - App foundation

## Active Task

Visually QA the app shell and prepare for Supabase auth.

## Goal

The static dashboard shell has been extracted and simple module routes now exist. The next task is to visually inspect the shell/routes, then prepare Supabase auth.

## Next Concrete Steps

1. Open `/`, `/daily`, `/projects`, `/habits`, `/health`, and `/money` in the browser.
2. Check desktop and mobile layout.
3. If the shell looks acceptable, start Supabase setup.
4. If the shell has layout issues, fix those before auth.

## Current Decision

Start with visible app structure before Supabase auth. The dashboard shell and module routes are implemented.

## Definition Of Done

- Dashboard shell exists and is extracted into reusable files.
- Static module routes exist.
- `npm run lint` passes.
- `npm run build` passes.
- Next implementation task is clear.
