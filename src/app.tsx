import { useEffect, useState } from 'react';

type RuntimeInfo = Awaited<ReturnType<typeof window.feather.getRuntimeInfo>>;

const setupSteps = [
  'Tailwind 4 is registered through the Vite renderer config.',
  'Drizzle is pointed at src/db/schema.ts with local libSQL and remote Turso support.',
  'The preload bridge exposes runtime details to the renderer safely.',
];

export function App() {
  const [runtimeInfo, setRuntimeInfo] = useState<RuntimeInfo | null>(null);

  useEffect(() => {
    void window.feather.getRuntimeInfo().then(setRuntimeInfo);
  }, []);

  return (
    <main className="min-h-screen bg-transparent px-6 py-10 text-slate-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="overflow-hidden rounded-[32px] border border-white/10 bg-white/6 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
          <div className="grid gap-8 px-8 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-emerald-200">
                Starter template
              </div>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                  Electron, React, Tailwind, and Drizzle in one clean starting point.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                  Clone this repo when you want Electron Forge with a modern
                  renderer, styling, and database tooling already wired up. The
                  included demo stays small on purpose so new projects can move
                  fast without deleting a lot of starter noise.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <StatusCard
                  label="Renderer"
                  value="React + Vite"
                  tone="cyan"
                />
                <StatusCard
                  label="Styles"
                  value="Tailwind 4"
                  tone="emerald"
                />
                <StatusCard
                  label="Database"
                  value="Drizzle + libSQL"
                  tone="amber"
                />
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                Runtime snapshot
              </p>
              <dl className="mt-5 space-y-4">
                <InfoRow
                  label="Platform"
                  value={runtimeInfo?.platform ?? 'Loading...'}
                />
                <InfoRow
                  label="Electron"
                  value={runtimeInfo?.electron ?? 'Loading...'}
                />
                <InfoRow
                  label="Chrome"
                  value={runtimeInfo?.chrome ?? 'Loading...'}
                />
                <InfoRow
                  label="Node"
                  value={runtimeInfo?.node ?? 'Loading...'}
                />
                <InfoRow
                  label="Database URL"
                  value={runtimeInfo?.databaseUrl ?? 'Loading...'}
                />
              </dl>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
              Next commands
            </p>
            <div className="mt-5 space-y-3">
              <Command command="pnpm dev" />
              <Command command="cp .env.example .env" />
              <Command command="pnpm db:generate" />
              <Command command="pnpm db:migrate" />
              <Command command="pnpm db:studio" />
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/6 p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
              What changed
            </p>
              <div className="mt-5 grid gap-4">
              {setupSteps.map((step) => (
                <div
                  key={step}
                  className="rounded-2xl border border-white/8 bg-slate-950/65 px-4 py-4 text-sm leading-6 text-slate-300"
                >
                  {step}
                </div>
              ))}
              <div className="rounded-2xl border border-cyan-300/10 bg-cyan-300/8 px-4 py-4 text-sm leading-6 text-cyan-50">
                Swap the sample schema, app shell, and window metadata for your
                project and you have a strong baseline for a new desktop app.
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function StatusCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'amber' | 'cyan' | 'emerald';
}) {
  const styles = {
    amber: 'border-amber-300/20 bg-amber-300/10 text-amber-100',
    cyan: 'border-cyan-300/20 bg-cyan-300/10 text-cyan-100',
    emerald: 'border-emerald-300/20 bg-emerald-300/10 text-emerald-100',
  };

  return (
    <div className={`rounded-2xl border px-4 py-4 ${styles[tone]}`}>
      <p className="text-xs uppercase tracking-[0.24em] opacity-70">{label}</p>
      <p className="mt-2 text-lg font-medium">{value}</p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-white/8 pb-4 last:border-b-0 last:pb-0">
      <dt className="text-xs uppercase tracking-[0.22em] text-slate-500">
        {label}
      </dt>
      <dd className="mt-2 break-all text-sm leading-6 text-slate-200">
        {value}
      </dd>
    </div>
  );
}

function Command({ command }: { command: string }) {
  return (
    <code className="block rounded-2xl border border-white/8 bg-slate-950/70 px-4 py-3 text-sm text-cyan-100">
      {command}
    </code>
  );
}
