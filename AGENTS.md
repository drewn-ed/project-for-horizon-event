<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Life-OS Agent Protocol

This repo is shared by the owner, Codex, and Claude Code. Treat the repo files as the shared source of truth. Do not rely on memory from a previous chat if the repo says something different.

## Project Context

- Product: Life-OS, a personal operating system for tasks, projects, habits, health, finance, and later AI-assisted reflection.
- Planning entry point: `life-os-planning/README.md`
- MVP scope: `life-os-planning/01-mvp-scope.md`
- Roadmap and hour plan: `life-os-planning/02-roadmap-hours.md`
- Current task: `life-os-planning/CURRENT_TASK.md`
- Agent handoff log: `life-os-planning/08-agent-handoff.md`

## Working Rules

- Read `life-os-planning/CURRENT_TASK.md` before editing.
- Keep changes small and reviewable.
- Prefer one feature path, one component, one migration, or one bugfix per session.
- Do not expand product scope without owner approval.
- Do not implement planned AI Companion features before the core app has useful structured data.
- Do not commit secrets, API keys, tokens, or `.env.local`.
- Before switching agents, update `life-os-planning/08-agent-handoff.md`.
- If another agent or the owner changed files, work with those changes. Do not revert them unless explicitly asked.

## Learning Priority

This is a Hack Club Horizons project. The owner needs to learn the stack and actively participate. Explain important implementation decisions in plain language and include manual test steps after code changes.

## Build Order

Default order unless `CURRENT_TASK.md` says otherwise:

1. Verify the app runs locally.
2. Build the app shell and navigation.
3. Add auth.
4. Add daily tasks.
5. Add projects and project logs.
6. Add habits.
7. Add health lite.
8. Add finance lite.
9. Add polish and submission docs.
10. Add AI Companion V1 only after real app data exists.
