"use client";
import { useState } from "react";
import { defaultPersona } from "@/templates/_personas";
import { Card, Eyebrow, PrimaryButton, EscapeLink, StatusBadge } from "@/templates/_components";

// Browse — discovery. The user filters a list and inspects one option.
// Use when GOAL.md's press release describes "I find the right one of many."

const persona = defaultPersona;

const states = [
  { code: "PA", name: "Pennsylvania", threshold: "$100K", ytd: 97840, status: "approaching" as const, note: "Will cross in 47 days at current pace. Register now to skip back-tax." },
  { code: "TX", name: "Texas", threshold: "$500K", ytd: 284100, status: "approaching" as const, note: "Counts gross — promo codes don't reduce the number." },
  { code: "IL", name: "Illinois", threshold: "$100K", ytd: 74200, status: "watching" as const, note: "Climbing steadily; not urgent." },
  { code: "MA", name: "Massachusetts", threshold: "$100K", ytd: 62800, status: "watching" as const, note: "Comfortably below." },
  { code: "OH", name: "Ohio", threshold: "$100K", ytd: 312400, status: "registered" as const, note: "Registered Mar 2024. Filings current." },
];

const filters = ["All", "Approaching", "Watching", "Registered"];

const toneFor = (status: "approaching" | "watching" | "registered") => {
  if (status === "approaching") return "warn" as const;
  if (status === "registered") return "accent" as const;
  return "neutral" as const;
};

export default function Page() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(states[0]!);
  const list = filter === "All" ? states : states.filter((s) => s.status.toLowerCase() === filter.toLowerCase());

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-6">
      <Eyebrow surface="All states · tax posture" persona={persona} />

      <div className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
              filter === f ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 space-y-2">
          {list.map((s) => (
            <button
              key={s.code}
              onClick={() => setSelected(s)}
              className={`w-full text-left rounded-xl border bg-white p-4 transition-colors ${
                selected.code === s.code ? "border-zinc-900 shadow-sm" : "border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{s.name}</p>
                  <p className="mt-0.5 text-xs text-zinc-500">${s.ytd.toLocaleString()} YTD · threshold {s.threshold}</p>
                </div>
                <StatusBadge tone={toneFor(s.status)}>{s.status}</StatusBadge>
              </div>
            </button>
          ))}
        </div>

        <Card className="lg:col-span-3 space-y-5 h-fit">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{selected.code} · {selected.status}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">{selected.name}</p>
            <p className="mt-1 text-sm text-zinc-600">${selected.ytd.toLocaleString()} YTD · threshold {selected.threshold}</p>
          </div>

          <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-4">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">What this means</p>
            <p className="mt-2 text-sm text-zinc-800 leading-relaxed">{selected.note}</p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <PrimaryButton>
              {selected.status === "approaching" ? "Register now" : selected.status === "registered" ? "View filings" : "Set reminder"}
            </PrimaryButton>
            <EscapeLink>More detail →</EscapeLink>
          </div>
        </Card>
      </div>
    </main>
  );
}
