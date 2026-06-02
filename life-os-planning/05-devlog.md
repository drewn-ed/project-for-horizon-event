# Devlog

Write entries manually after real work sessions.

Keep it short, concrete, and honest. This is not just for Horizons. It helps you remember what you learned.

## Template

```md
## YYYY-MM-DD - Session title

Time worked: Xh Ym
Phase:
Task:

What I built:
- 

What I learned:
- 

What broke or confused me:
- 

Next step:
- 

Commit:
- 
```

## 2026-06-01 - Planning split

Time worked: not logged here
Phase: Phase 0 - Setup and planning
Task: Split the large Life-OS idea into smaller planning documents.

What changed:
- Created a dedicated planning folder.
- Separated product brief, MVP scope, roadmap, AI-agent rules, data model, submission checklist, and learning plan.

Next step:
- Confirm Hackatime tracking works in the chosen IDE.
- Decide the first implementation task.

## 2026-06-02 - Agent coordination setup

Time worked: not logged here
Phase: Phase 0 - Setup and planning
Task: Create a shared workflow for Codex and Claude Code.

What I built:
- Added a shared agent protocol in `AGENTS.md`.
- Updated `CLAUDE.md` so Claude Code reads the same project rules.
- Added `CURRENT_TASK.md` for the active task.
- Added `08-agent-handoff.md` for switching between agents.

What I learned:
- Codex and Claude Code should coordinate through repository files, not through hidden chat context.

What broke or confused me:
- Nothing yet. The app still needs a local run check.

Next step:
- Run the app locally and verify the default Next.js page loads.

Commit:
- Not committed yet.

## 2026-06-02 - Static module routes

Time worked: not logged here
Phase: Phase 1 - App foundation
Task: Add first static routes for Life-OS modules.

What I built:
- Added `/daily`, `/projects`, `/habits`, `/health`, and `/money`.
- Added a shared module placeholder page.
- Updated dashboard navigation to use real internal links.

What I learned:
- Next internal navigation should use `next/link`.
- `as const` data can produce readonly arrays, so component props should accept `ReadonlyArray` when appropriate.

What broke or confused me:
- Lint caught plain `<a>` for internal navigation.
- TypeScript caught readonly metrics being passed to mutable prop types.

Next step:
- Visually inspect the routes, then start Supabase auth setup.

Commit:
- Not committed yet.

## 2026-06-02 - Dashboard shell refactor

Time worked: not logged here
Phase: Phase 1 - App foundation
Task: Extract the first dashboard shell into reusable files.

What I built:
- Made `src/app/page.tsx` a thin entrypoint.
- Added `src/components/dashboard/dashboard-shell.tsx` for the shell UI.
- Added `src/lib/dashboard-data.ts` for mock navigation, task, project, and habit data.

What I learned:
- Keeping data separate from UI makes the future Supabase step easier.
- A long page file becomes hard to reason about quickly, even before real features exist.

What broke or confused me:
- Nothing in this step.

Next step:
- Add real static routes for the core modules and point nav links to them.

Commit:
- Not committed yet.

## 2026-06-02 - First app shell

Time worked: not logged here
Phase: Phase 1 - App foundation
Task: Replace the default Next.js starter page with a Life-OS dashboard shell.

What I built:
- Static Life-OS dashboard shell with sidebar, mobile nav, today's mission, task queue, active projects, habits, and system insight.
- Updated app metadata.
- Removed Google font dependency from the root layout so builds are less dependent on network access.

What I learned:
- The first UI step should be product structure, not auth or AI.
- External font fetching can make local/sandbox builds brittle.

What broke or confused me:
- Initial lint failed on an unescaped apostrophe in JSX.
- Sandbox build hit a Turbopack environment error while binding a local processing port, but the build passed outside the sandbox.

Next step:
- Run the dev server and visually inspect the shell.
- Then decide between extracting components or starting Supabase auth.

Commit:
- Not committed yet.
