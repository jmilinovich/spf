"use client";
import { defaultPersona } from "@/templates/_personas";

// Dashboard — continuous truth. The user opens this every Monday.
// Use when GOAL.md's press release describes a recurring check-in, no done state.

const persona = defaultPersona;
const weeks = [3120, 3840, 3210, 4180];
const max = Math.max(...weeks);

export default function Page() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 space-y-6">
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Tax compliance · week ending Sept 28</p>
          <p className="mt-1 text-sm text-zinc-700"><span className="font-medium text-zinc-900">{persona.role.split(", ")[1] ?? persona.role}</span> · {persona.name} · {persona.context}</p>
        </div>
        <button className="text-xs text-zinc-500 underline hover:text-zinc-700">Refresh · 2 min ago →</button>
      </header>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">States approaching nexus</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">3</p>
          <p className="mt-1 text-xs text-amber-700">PA in 47 days · TX in 92 · IL in 138</p>
        </Card>
        <Card>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Active registrations</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">8</p>
          <p className="mt-1 text-xs text-zinc-600">All filings current through Aug</p>
        </Card>
        <Card>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Hours returned this month</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-emerald-700">6.4</p>
          <p className="mt-1 text-xs text-zinc-600">vs. running this manually</p>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 rounded-xl border border-zinc-200 bg-white shadow-sm p-6">
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">YTD sales by state — top 4</p>
          <div className="mt-5 grid grid-cols-4 gap-3 items-end h-40">
            {weeks.map((w, i) => (
              <div key={i} className="space-y-2 flex flex-col items-stretch justify-end h-full">
                <div className="flex-1 flex items-end"><div className="w-full rounded-md bg-emerald-100" style={{ height: `${(w / max) * 100}%` }} /></div>
                <p className="text-xs text-zinc-500 text-center">{["OH", "PA", "KY", "IN"][i]}</p>
                <p className="text-xs font-medium text-zinc-700 tabular-nums text-center">${(w / 1000).toFixed(1)}k</p>
              </div>
            ))}
          </div>
        </div>
        <Card>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">3 things to look at</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li><p className="font-medium text-zinc-900">PA approaching threshold</p><p className="text-zinc-600">Set up registration before crossing.</p></li>
            <li><p className="font-medium text-zinc-900">Aug TX return due Oct 20</p><p className="text-zinc-600">We&apos;ll file automatically.</p></li>
            <li><p className="font-medium text-zinc-900">Exemption cert from Whole Foods</p><p className="text-zinc-600">Missing for 3 recent wholesale orders.</p></li>
          </ul>
        </Card>
      </div>

      <Card>
        <p className="text-sm text-zinc-700">You spent <span className="font-medium text-zinc-900">3.6 hours</span> on tax this month. Last quarter average: 9.2 hours. The gap is what this surface buys you.</p>
      </Card>
    </main>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6">{children}</div>;
}
