"use client";
import { defaultPersona } from "@/templates/_personas";

// Stream — a long-running operation. The user opens this and watches it work.
// Use when GOAL.md's press release describes "the system worked on this for X minutes/hours."

const persona = defaultPersona;

const phases = [
  { label: "Pull last 24 months of sales by state", status: "done", detail: "184,210 transactions read · 12 sec" },
  { label: "Identify states approaching threshold", status: "done", detail: "PA, TX, IL flagged · 3 states need action" },
  { label: "Draft registration paperwork for PA", status: "running", detail: "Filling 8 of 14 fields from store data (57%)" },
  { label: "Submit to PA Department of Revenue", status: "waiting", detail: "Will pause for your signature" },
  { label: "Configure automatic filing on PA returns", status: "waiting", detail: "Atomic. Reversible for 7 days." },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 space-y-6">
      <header>
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Multi-state tax setup · running</p>
        <p className="mt-1 text-sm text-zinc-700"><span className="font-medium text-zinc-900">{persona.role.split(", ")[1] ?? persona.role}</span> · {persona.name} · {persona.context}</p>
      </header>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Setting up 3 new state registrations</p>
        <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">8m 24s</p>
        <p className="mt-1 text-sm text-zinc-600">Estimated 4m 30s remaining. You don&apos;t have to watch — we&apos;ll page you for the signature step.</p>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6">
        <ol className="space-y-5">
          {phases.map((p, i) => (
            <li key={i} className="flex gap-4">
              <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                  p.status === "done"
                    ? "bg-emerald-500 text-white"
                    : p.status === "running"
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-100 text-zinc-500"
                }`}
              >
                {p.status === "done" ? "✓" : p.status === "running" ? "▸" : i + 1}
              </span>
              <div className="flex-1">
                <p className={`text-sm font-medium ${p.status === "waiting" ? "text-zinc-500" : "text-zinc-900"}`}>{p.label}</p>
                <p className="mt-0.5 text-sm text-zinc-600">{p.detail}</p>
                {p.status === "running" && (
                  <div className="mt-2 h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                    <div className="h-full bg-zinc-900" style={{ width: "57%" }} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex items-center justify-between">
        <button className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50">Pause</button>
        <button className="text-sm text-zinc-500 underline hover:text-zinc-700">Cancel — leave as-is →</button>
      </div>
    </main>
  );
}
