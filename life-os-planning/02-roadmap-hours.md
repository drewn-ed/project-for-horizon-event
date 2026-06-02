# Roadmap And Hours

This roadmap is designed for meaningful Horizons progress. The point is not to inflate time. The point is to spend 100-120 hours learning and shipping a project with visible growth.

Check current Horizons requirements before submission. As of the planning discussion, the expected model is roughly:

- base requirement: about 30-35 coding hours depending on event
- travel aid: roughly 8.5 USD per hour above the base requirement
- all hours should be real, trackable coding time through Hackatime or an accepted fallback

## Phase 0 - Setup And Planning, 4-6h

- confirm Hackatime works in the IDE
- create GitHub repo
- clean README
- set up project docs
- choose exact MVP modules
- write initial database plan

Output:

- repo exists
- Hackatime records activity
- planning docs exist
- first issue/task list exists

## Phase 1 - App Foundation, 18-25h

- Next.js app structure
- Tailwind styling baseline
- shared layout
- basic navigation
- dashboard shell
- Supabase project setup
- Supabase client helpers
- auth pages
- middleware or route protection
- first deploy

Output:

- user can open deployed app
- login/logout works
- dashboard route is protected

## Phase 2 - Daily And Projects, 20-25h

- daily tasks table
- task CRUD
- project table
- project CRUD
- project detail page
- project logs timeline
- dashboard widgets using real data

Output:

- app is useful for daily work
- project progress can be logged
- this should be the first Horizons-submittable version

## Phase 3 - Habits And Health Lite, 15-18h

- habits table
- habit completion logs
- simple streak/weekly completion
- sleep or workout entries
- health widget on dashboard
- mobile polish for forms

Output:

- user can track consistency
- dashboard connects daily work with health habits

## Phase 4 - Finance Lite, 15-18h

- accounts or manual balances
- transactions
- category totals
- monthly spending summary
- simple net worth number
- finance dashboard widget

Output:

- user can track money at a basic but useful level

## Phase 5 - Review, Export, Polish, 10-15h

- weekly review page
- basic charts
- empty states
- loading states
- bug fixing
- README with screenshots
- demo data
- submission notes

Output:

- app looks coherent
- demo can be recorded
- README is good enough for an evaluator

## Phase 6 - AI Companion V1, 20-25h

Only start this after the app has real data.

- AI chat UI
- server-side AI route
- context builder from recent tasks, projects, habits, health, and finance
- simple read-only answers first
- one safe tool action, for example add a project log or daily task
- store conversations

Output:

- AI can answer questions about the user's own data
- AI can perform one limited, reviewable action

## Recommended Hour Targets

- 35-45h: MVP that can be submitted and shown
- 80h: strong app with multiple modules
- 110-120h: polished app with AI Companion V1
- 130h: safer target if travel aid needs a buffer

## Commit Rhythm

Commit after every meaningful block:

- one migration
- one page
- one CRUD flow
- one dashboard widget
- one bugfix group
- one documentation update

Avoid one giant commit after many hours. It makes progress harder to review and harder to learn from.

