export const navItems = [
  { label: "Today", key: "T", href: "/" },
  { label: "Projects", key: "P", href: "/projects" },
  { label: "Habits", key: "H", href: "/habits" },
  { label: "Health", key: "V", href: "/health" },
  { label: "Money", key: "M", href: "/money" },
];

export const tasks = [
  { title: "Ship app shell", meta: "Life-OS / Phase 1", status: "Focus" },
  { title: "Confirm Hackatime tracking", meta: "Horizons", status: "Setup" },
  { title: "Write first manual devlog", meta: "Learning", status: "Review" },
];

export const projects = [
  { name: "Life-OS", progress: "18%", detail: "Planning split complete" },
  { name: "Garage marketplace", progress: "Idea", detail: "Business scope parked" },
  { name: "Horizons prep", progress: "Active", detail: "Targeting 100-120h" },
];

export const habits = [
  { name: "Code", value: "2d", tone: "bg-lime-400" },
  { name: "Gym", value: "4x", tone: "bg-cyan-400" },
  { name: "Sleep", value: "7.5h", tone: "bg-amber-300" },
  { name: "Review", value: "1/1", tone: "bg-rose-400" },
];

export const modules = {
  daily: {
    title: "Daily",
    eyebrow: "Execution layer",
    description:
      "Tasks, routines, daily notes, and the short list of actions that should actually happen today.",
    nextBuild: "Daily task CRUD with date and status filters.",
    metrics: [
      { label: "Today's tasks", value: "3" },
      { label: "Done", value: "0" },
      { label: "Priority", value: "Shell" },
    ],
  },
  projects: {
    title: "Projects",
    eyebrow: "Momentum layer",
    description:
      "Project briefs, progress logs, milestones, and the place where long-term work becomes visible.",
    nextBuild: "Project list, project detail page, and progress log timeline.",
    metrics: [
      { label: "Active", value: "3" },
      { label: "Logs", value: "0" },
      { label: "Next", value: "CRUD" },
    ],
  },
  habits: {
    title: "Habits",
    eyebrow: "Consistency layer",
    description:
      "Recurring behaviors, streaks, and simple signals that show whether the system is being followed.",
    nextBuild: "Habit creation, daily completion logs, and weekly completion view.",
    metrics: [
      { label: "Tracked", value: "4" },
      { label: "Streak", value: "2d" },
      { label: "Next", value: "Logs" },
    ],
  },
  health: {
    title: "Health",
    eyebrow: "Body layer",
    description:
      "Sleep, workouts, energy, and simple health notes before any complex wearable integrations.",
    nextBuild: "Sleep entries first, then lightweight workout entries.",
    metrics: [
      { label: "Sleep", value: "7.5h" },
      { label: "Gym", value: "4x" },
      { label: "Next", value: "Sleep" },
    ],
  },
  money: {
    title: "Money",
    eyebrow: "Finance layer",
    description:
      "Manual accounts, spending, subscriptions, and net-worth snapshots without bank integrations.",
    nextBuild: "Manual accounts, transactions, and a monthly spending summary.",
    metrics: [
      { label: "Accounts", value: "0" },
      { label: "Entries", value: "0" },
      { label: "Next", value: "Manual" },
    ],
  },
} as const;
