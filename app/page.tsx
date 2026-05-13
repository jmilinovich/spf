export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 px-6 py-24">
      <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
        spf · software prototype factory
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
        Waiting for GOAL.md.
      </h1>
      <p className="text-base leading-7 text-zinc-700">
        This page renders the user-facing surface for whatever problem is named in{" "}
        <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">GOAL.md</code>.
        Fill <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">intake/&lt;case&gt;.md</code>{" "}
        first, write <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">GOAL.md</code>{" "}
        from it second, then build the surface third.
      </p>
    </main>
  );
}
