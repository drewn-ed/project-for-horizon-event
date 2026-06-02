# Life-OS Planning

This folder is the working brain of the Life-OS project.

The original master spec was useful as a vision document, but it mixed product vision, Horizons strategy, database design, AI-agent rules, and implementation tasks in one large file. This split is meant to make the project easier to build in small, trackable blocks.

## Start Here

1. Read [00-product-brief.md](00-product-brief.md) to understand what Life-OS is.
2. Read [01-mvp-scope.md](01-mvp-scope.md) before building any feature.
3. Use [02-roadmap-hours.md](02-roadmap-hours.md) to choose the next task and keep Horizons hours meaningful.
4. Keep [05-devlog.md](05-devlog.md) updated manually after real work sessions.

## Documents

- [00-product-brief.md](00-product-brief.md) - product idea, audience, principles
- [01-mvp-scope.md](01-mvp-scope.md) - what belongs in the first usable version
- [02-roadmap-hours.md](02-roadmap-hours.md) - staged 35h, 80h, 120h plan
- [03-ai-agent-rules.md](03-ai-agent-rules.md) - how Claude/Codex should help without becoming autopilot
- [04-data-model-mvp.md](04-data-model-mvp.md) - small initial database model
- [05-devlog.md](05-devlog.md) - manual work log for learning and accountability
- [06-horizons-submission.md](06-horizons-submission.md) - submission checklist
- [07-learning-plan.md](07-learning-plan.md) - what each phase should teach
- [CURRENT_TASK.md](CURRENT_TASK.md) - the one task Codex, Claude Code, and the owner should focus on now
- [08-agent-handoff.md](08-agent-handoff.md) - notes for switching between agents without losing context

## Current Decision

The project should start as a focused Life-OS MVP:

- auth
- dashboard shell
- daily tasks
- projects and project logs
- habits
- simple fitness or sleep logs
- basic finance tracker
- manual devlog and README

AI Companion is a later feature. It becomes useful only after the app has enough structured data.
