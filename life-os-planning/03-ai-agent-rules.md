# AI Agent Rules

This project can use AI tools, but the owner must stay actively involved. The goal is to learn programming while building, not to have an agent silently generate a product.

## Core Rule

AI agents should help in small, understandable chunks.

Good chunk sizes:

- one file
- one component
- one database migration
- one API route
- one bug
- one small feature path

Bad chunk sizes:

- entire module
- entire app
- all database tables at once
- all UI pages at once
- large rewrites without explanation

## What The Agent Should Do

- explain the next step before editing important files
- prefer existing project patterns
- keep changes scoped
- add comments only where they clarify non-obvious logic
- suggest tests or manual checks
- keep secrets out of code
- ask before changing the product scope

## What The Owner Should Do

- read changes before accepting them
- run the app
- test the feature manually
- write Horizons updates in their own words
- commit progress regularly
- keep the devlog honest
- ask "why" when code is unclear

## Suggested Prompt For Coding Sessions

```text
We are building Life-OS. Read life-os-planning/README.md first.

Current phase: [phase name]
Current task: [small task]

Work in a small, reviewable change. Explain the main idea before editing.
Do not build unrelated features. Do not expand scope unless I approve it.
After the change, tell me what to test manually.
```

## Horizons Integrity

Do not fake hours.

Planning, debugging, reading docs, and reviewing code are valid parts of building, but the safest tracked work is real activity inside the project repo with Hackatime running.

Descriptions, devlogs, and project updates should be written manually by the owner. AI can help with structure, but the final wording should be personal and honest.

