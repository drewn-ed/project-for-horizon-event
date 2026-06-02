# Current Task

## Active Phase

Phase 1 - App foundation

## Active Task

Build Supabase auth (build-order step 3). Foundation is done; next is the login page.

## Goal

Supabase client helpers and env are in place. The next task is a working login
page so a user can sign in, then protect the dashboard routes with middleware.

## Done So Far (auth)

- Installed `@supabase/ssr` and `@supabase/supabase-js`.
- Created `src/lib/supabase/client.ts` (browser client).
- Created `src/lib/supabase/server.ts` (server client, cookie-based session).
- Created `.env.local` (git-ignored) with project URL + publishable key.

## Next Concrete Steps

1. Decide auth method: email+password vs magic link.
2. Build the login page under `src/app/(auth)/login/page.tsx`.
3. Add middleware to protect `/`, `/daily`, `/projects`, `/habits`, `/health`, `/money`.
4. Add logout.
5. Manually test: log in, refresh stays logged in, log out, protected routes redirect.

## Current Decision

Build visible auth before any database tables. Workflow is coach-style: the agent
explains and scaffolds, the owner writes most of the code.

## Definition Of Done

- A user can sign in and out.
- Session persists across refresh.
- Unauthenticated users are redirected away from dashboard routes.
- `npm run lint` and `npm run build` pass.
