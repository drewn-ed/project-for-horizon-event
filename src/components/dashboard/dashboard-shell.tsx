import type { ReactNode } from "react";
import Link from "next/link";
import { habits, navItems, projects, tasks } from "@/lib/dashboard-data";

export function DashboardShell() {
  return (
    <main className="min-h-screen bg-[#0d0f0e] text-stone-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <Sidebar />
        <section className="flex min-w-0 flex-1 flex-col">
          <DashboardHeader />
          <DashboardContent />
          <MobileNavigation />
        </section>
      </div>
    </main>
  );
}

function Sidebar() {
  return (
    <aside className="hidden w-72 border-r border-stone-800/80 bg-[#111412] px-5 py-6 lg:block">
      <div className="mb-9 flex items-center gap-3">
        <div className="flex size-11 items-center justify-center border border-lime-300/50 bg-lime-300 text-sm font-black text-black">
          LO
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-lime-300">
            Life-OS
          </p>
          <p className="text-xs text-stone-500">Personal command center</p>
        </div>
      </div>

      <DesktopNavigation />

      <div className="mt-10 border border-stone-800 bg-[#0b0d0c] p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
          Horizons target
        </p>
        <p className="mt-3 text-3xl font-black">120h</p>
        <div className="mt-4 h-2 bg-stone-800">
          <div className="h-full w-[12%] bg-lime-300" />
        </div>
        <p className="mt-3 text-xs leading-5 text-stone-400">
          Build in small sessions. Commit often. Explain decisions.
        </p>
      </div>
    </aside>
  );
}

function DesktopNavigation() {
  return (
    <nav className="space-y-2">
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="flex items-center gap-3 border border-transparent px-3 py-3 text-sm text-stone-300 transition hover:border-stone-700 hover:bg-stone-900 hover:text-white"
        >
          <span className="flex size-7 items-center justify-center bg-stone-800 text-xs font-bold text-stone-300">
            {item.key}
          </span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

function DashboardHeader() {
  return (
    <header className="border-b border-stone-800/80 bg-[#111412]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Tuesday protocol
          </p>
          <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
            Build the system before the assistant.
          </h1>
        </div>
        <button className="h-11 border border-lime-300 bg-lime-300 px-5 text-sm font-bold text-black transition hover:bg-transparent hover:text-lime-200">
          Add entry
        </button>
      </div>
    </header>
  );
}

function DashboardContent() {
  return (
    <div className="grid flex-1 gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
      <section className="space-y-4">
        <MissionPanel />
        <div className="grid gap-4 lg:grid-cols-2">
          <DailyQueue />
          <ActiveProjects />
        </div>
      </section>

      <section className="space-y-4">
        <HabitSignal />
        <SystemInsight />
        <AiCompanionStatus />
      </section>
    </div>
  );
}

function MissionPanel() {
  return (
    <div className="border border-stone-800 bg-[#151816] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-lime-300">
            Today&apos;s mission
          </p>
          <h2 className="mt-3 max-w-2xl text-2xl font-black text-white">
            Turn the empty starter app into a working Life-OS shell.
          </h2>
        </div>
        <span className="border border-stone-700 px-3 py-1 text-xs text-stone-300">
          Phase 1
        </span>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <Metric label="Focus blocks" value="2" accent="text-lime-300" />
        <Metric label="Open tasks" value="3" accent="text-cyan-300" />
        <Metric label="Next milestone" value="Shell" accent="text-amber-300" />
      </div>
    </div>
  );
}

function DailyQueue() {
  return (
    <Panel title="Daily queue" eyebrow="Execution">
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.title}
            className="border border-stone-800 bg-[#0d0f0e] p-3"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-white">{task.title}</p>
              <span className="text-xs text-lime-300">{task.status}</span>
            </div>
            <p className="mt-1 text-sm text-stone-500">{task.meta}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ActiveProjects() {
  return (
    <Panel title="Active projects" eyebrow="Momentum">
      <div className="space-y-3">
        {projects.map((project) => (
          <div
            key={project.name}
            className="grid grid-cols-[1fr_auto] gap-3 border-b border-stone-800 pb-3 last:border-0 last:pb-0"
          >
            <div>
              <p className="font-semibold text-white">{project.name}</p>
              <p className="mt-1 text-sm text-stone-500">{project.detail}</p>
            </div>
            <span className="text-sm font-bold text-cyan-300">
              {project.progress}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function HabitSignal() {
  return (
    <Panel title="Habit signal" eyebrow="Consistency">
      <div className="grid grid-cols-2 gap-3">
        {habits.map((habit) => (
          <div key={habit.name} className="border border-stone-800 p-4">
            <div className={`mb-5 h-1.5 w-12 ${habit.tone}`} />
            <p className="text-sm text-stone-500">{habit.name}</p>
            <p className="mt-1 text-2xl font-black text-white">{habit.value}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function SystemInsight() {
  return (
    <Panel title="System insight" eyebrow="Why this first">
      <p className="text-sm leading-6 text-stone-300">
        The app shell teaches layout, component structure, responsive design, and
        product thinking before the database adds complexity.
      </p>
      <div className="mt-5 border-l-2 border-lime-300 pl-4">
        <p className="text-sm font-semibold text-white">Next task after this</p>
        <p className="mt-1 text-sm text-stone-500">
          Convert mock dashboard sections into reusable components.
        </p>
      </div>
    </Panel>
  );
}

function AiCompanionStatus() {
  return (
    <div className="border border-stone-800 bg-[#151816] p-5">
      <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
        AI Companion
      </p>
      <p className="mt-3 text-xl font-black text-white">Parked for now</p>
      <p className="mt-2 text-sm leading-6 text-stone-400">
        Add it after tasks, projects, habits, health, and finance create enough
        real data to reason about.
      </p>
    </div>
  );
}

function MobileNavigation() {
  return (
    <nav className="grid grid-cols-5 border-t border-stone-800 bg-[#111412] lg:hidden">
      {navItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="flex flex-col items-center gap-1 px-1 py-3 text-xs text-stone-400"
        >
          <span className="font-bold text-stone-200">{item.key}</span>
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function Metric({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="border border-stone-800 bg-[#0d0f0e] p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-stone-500">
        {label}
      </p>
      <p className={`mt-2 text-3xl font-black ${accent}`}>{value}</p>
    </div>
  );
}

function Panel({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <section className="border border-stone-800 bg-[#151816] p-5">
      <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
        {eyebrow}
      </p>
      <h2 className="mt-2 mb-5 text-xl font-black text-white">{title}</h2>
      {children}
    </section>
  );
}
