# MVP Scope

The MVP should be useful after 35-45 hours, not after 120 hours.

The goal is to ship a real app early, then deepen it.

## MVP Definition

Life-OS MVP is complete when a user can:

1. Sign in.
2. See a dashboard.
3. Add and complete daily tasks.
4. Create projects.
5. Add project logs.
6. Track a few habits.
7. Add simple fitness or sleep entries.
8. Add simple finance entries.
9. Use the app on mobile without layout breaking.
10. Deploy it and show a public demo.

## Must-Have Features

### Auth

- Supabase email login or magic link
- protected dashboard routes
- logout
- one user can only see their own data

### Dashboard Shell

- sidebar on desktop
- bottom nav on mobile
- today summary
- active projects
- tasks due today
- habit streak summary
- simple finance or health widget

### Daily

- create task
- mark done
- edit task
- delete task
- filter by date/status

### Projects

- create project
- project list
- project detail
- project logs timeline
- basic project status

### Habits

- create habit
- mark habit completed today
- streak or weekly completion display

### Health Lite

Choose one for MVP:

- sleep entries: date, duration, quality, notes
- workout entries: date, name, duration, feeling, notes

Do not build full exercise/set tracking until the basics work.

### Finance Lite

- add account or manual balance
- add income/expense
- show monthly total
- show net worth number if accounts exist

## Nice-To-Have After MVP

- workout sets
- finance charts
- subscriptions
- nutrition
- learning tracker
- goals and milestones
- AI chat
- AI data entry
- weekly review
- data export
- PWA install polish

## Explicitly Out Of MVP

- Apple Watch or HealthKit
- bank APIs
- broker or crypto APIs
- realtime collaboration
- public user profiles
- payments
- complex notification system
- fully automated AI actions

## MVP Quality Bar

The MVP does not need every feature, but the included features should feel finished:

- no broken navigation
- forms validate required fields
- loading and empty states exist
- mobile layout is usable
- database errors do not crash the page
- README explains how to run the project

