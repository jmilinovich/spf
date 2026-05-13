"use client";
import { useState } from "react";
import { defaultPersona } from "@/templates/_personas";

// Editor — live editing. The user changes things and they take effect.
// Use when GOAL.md's press release describes "I edit, the system saves silently."

const persona = defaultPersona;

const states = [
  { code: "OH", name: "Ohio", registered: true, autoFile: true, schedule: "monthly" },
  { code: "PA", name: "Pennsylvania", registered: false, autoFile: false, schedule: "—" },
  { code: "TX", name: "Texas", registered: false, autoFile: false, schedule: "—" },
  { code: "IL", name: "Illinois", registered: false, autoFile: false, schedule: "—" },
];

export default function Page() {
  const [savedAt, setSavedAt] = useState("12 sec ago");
  const [selected, setSelected] = useState(0);
  const [rows, setRows] = useState(states);
  const row = rows[selected]!;

  const setField = <K extends keyof typeof row>(key: K, value: typeof row[K]) => {
    setRows((prev) => prev.map((r, i) => (i === selected ? { ...r, [key]: value } : r)));
    setSavedAt("just now");
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 space-y-6">
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Tax registrations · live edit</p>
          <p className="mt-1 text-sm text-zinc-700"><span className="font-medium text-zinc-900">{persona.role.split(", ")[1] ?? persona.role}</span> · {persona.name} · {persona.context}</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-[11px] text-emerald-800 font-medium">Saved · {savedAt}</span>
        </div>
      </header>

      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-1 space-y-1">
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500 px-3 pb-2">{rows.length} states</p>
          {rows.map((s, i) => (
            <button
              key={s.code}
              onClick={() => setSelected(i)}
              className={`w-full text-left rounded-lg px-3 py-2.5 transition-colors ${
                i === selected ? "bg-zinc-900 text-white" : "bg-transparent text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              <p className="text-sm font-medium leading-tight">{s.name}</p>
              <p className={`mt-0.5 text-[11px] ${i === selected ? "text-zinc-300" : "text-zinc-500"}`}>
                {s.code} · {s.registered ? "registered" : "not registered"}
              </p>
            </button>
          ))}
        </div>

        <div className="col-span-3 space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{row.code}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">{row.name}</p>
            </div>

            <Toggle on={row.registered} onChange={() => setField("registered", !row.registered)} title="Registered for sales tax" sub="Off = we don't collect for buyers here. On = we file when due." />
            <Toggle on={row.autoFile} onChange={() => setField("autoFile", !row.autoFile)} title="Automatic filing" sub="Submit returns on the schedule below. Pause anytime." />

            <div>
              <p className="text-sm font-medium text-zinc-900">Filing schedule</p>
              <p className="mt-0.5 text-xs text-zinc-500">Most merchants your size file monthly.</p>
              <div className="mt-2 flex gap-2">
                {["monthly", "quarterly", "annually", "—"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setField("schedule", opt)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      row.schedule === opt ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 bg-white text-zinc-700"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span>Changes save automatically. Toggle off to revert.</span>
            <button className="text-zinc-500 underline hover:text-zinc-700">← Back to dashboard</button>
          </div>
        </div>
      </div>
    </main>
  );
}

function Toggle({ on, onChange, title, sub }: { on: boolean; onChange: () => void; title: string; sub: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-zinc-900">{title}</p>
        <p className="mt-0.5 text-sm text-zinc-600">{sub}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-emerald-500" : "bg-zinc-200"}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}
