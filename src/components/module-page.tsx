import Link from "next/link";
import { navItems } from "@/lib/dashboard-data";

type ModulePageProps = {
  title: string;
  eyebrow: string;
  description: string;
  nextBuild: string;
  metrics: ReadonlyArray<{
    label: string;
    value: string;
  }>;
};

export function ModulePage({
  title,
  eyebrow,
  description,
  nextBuild,
  metrics,
}: ModulePageProps) {
  return (
    <main className="min-h-screen bg-[#0d0f0e] px-4 py-5 text-stone-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex border border-stone-800 px-3 py-2 text-sm text-stone-300 transition hover:border-lime-300 hover:text-lime-200"
        >
          Back to dashboard
        </Link>

        <section className="mt-6 border border-stone-800 bg-[#151816] p-5 sm:p-7">
          <p className="text-xs uppercase tracking-[0.28em] text-lime-300">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            {description}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="border border-stone-800 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-stone-500">
                  {metric.label}
                </p>
                <p className="mt-2 text-3xl font-black text-white">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 border-l-2 border-lime-300 pl-4">
            <p className="text-sm font-semibold text-white">Next build step</p>
            <p className="mt-1 text-sm leading-6 text-stone-400">{nextBuild}</p>
          </div>
        </section>

        <nav className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="border border-stone-800 bg-[#111412] px-3 py-3 text-sm text-stone-300 transition hover:border-lime-300 hover:text-white"
            >
              <span className="mr-2 text-xs font-bold text-lime-300">
                {item.key}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
