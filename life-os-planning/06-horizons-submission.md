# Horizons Submission Checklist

Use this before submitting Life-OS to Horizons.

## Verify Current Rules

Before submission, check the current Horizons website and FAQ again.

Confirm:

- required base hours for the target event
- travel aid calculation
- project submission deadline
- open-source requirements
- AI usage rules
- demo requirements

## Project Requirements

- GitHub repository is public.
- README explains what the app does.
- README includes setup instructions.
- README includes screenshots or demo GIF/video link.
- Deployed demo exists, if possible.
- Main features work without secret local-only setup.
- No API keys or private credentials are committed.

## Technical Readiness

- app builds successfully
- app runs locally
- auth works
- database migrations are included
- RLS policies are enabled for user data
- mobile layout is usable
- empty states exist
- common errors are handled

## Demo Story

The demo should show a real user flow:

1. Sign in.
2. Add today's tasks.
3. Create a project.
4. Add a project log.
5. Complete a habit.
6. Add a health or finance entry.
7. See dashboard update.
8. If AI exists, ask it a question about the tracked data.

## README Outline

```md
# Life-OS

Personal operating system for goals, tasks, projects, habits, health, finance, and AI-assisted reflection.

## Demo

## Features

## Tech Stack

## Screenshots

## Local Development

## Environment Variables

## Database Setup

## Roadmap

## Horizons Notes
```

## Things Not To Claim

Do not claim features are finished if they are only planned.

Be clear with labels:

- Done
- In progress
- Planned

