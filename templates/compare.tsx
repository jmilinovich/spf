"use client";
import { defaultPersona } from "@/templates/_personas";

// Compare — pick among N. Parallel cards with the same rows.
// Use when GOAL.md's press release describes "I'm picking between 3 options."

const persona = defaultPersona;

const options = [
  {
    name: "DIY with a CPA",
    cost: "$8,400/yr",
    perFiling: "$700",
    coverage: "States you tell them about",
    speed: "Days per question",
    fitFor: "Predictable single-state setup",
    tone: "neutral",
    pick: "Stay with my CPA",
    note: "Cheap on paper. Slow on the days you need fast answers.",
  },
  {
    name: "Shopify Tax + auto-filing",
    cost: "$2,400/yr",
    perFiling: "Included",
    coverage: "All 50 states tracked",
    speed: "Real-time threshold alerts",
    fitFor: "Multi-state growth",
    tone: "accent",
    pick: "Switch to Shopify Tax",
    note: "Reads like a partner, not a vendor. Best fit for your trajectory.",
  },
  {
    name: "Avalara enterprise",
    cost: "$18,000/yr",
    perFiling: "Included",
    coverage: "All 50 states + international",
    speed: "Real-time, enterprise SLA",
    fitFor: "$10M+ multi-country",
    tone: "neutral",
    pick: "Pick Avalara",
    note: "Built for scale you don't have yet. Worth a re-visit at $5M GMV.",
  },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 space-y-6">
      <header>
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">How would you like to handle tax for the next year?</p>
        <p className="mt-1 text-sm text-zinc-700"><span className="font-medium text-zinc-900">{persona.role.split(", ")[1] ?? persona.role}</span> · {persona.name} · {persona.context}</p>
      </header>

      <div className="grid grid-cols-3 gap-4">
        {options.map((o) => (
          <div
            key={o.name}
            className={`rounded-xl border bg-white shadow-sm overflow-hidden ${
              o.tone === "accent" ? "border-emerald-300 ring-1 ring-emerald-200" : "border-zinc-200"
            }`}
          >
            {o.tone === "accent" && (
              <div className="bg-emerald-500 text-white text-[10px] font-medium uppercase tracking-widest px-4 py-1">
                Best fit for Connect Roasters
              </div>
            )}
            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{o.fitFor}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">{o.name}</p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">Est. annual cost for your volume</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums">{o.cost}</p>
                <p className="mt-1 text-xs text-zinc-500">{o.perFiling} per filing</p>
              </div>

              <div className="space-y-2 border-t border-zinc-100 pt-4">
                <Row k="Coverage" v={o.coverage} />
                <Row k="Speed" v={o.speed} />
              </div>

              <p className="text-sm text-zinc-700 leading-relaxed">{o.note}</p>

              <button
                className={`w-full rounded-lg px-4 py-2 text-sm font-medium ${
                  o.tone === "accent" ? "bg-emerald-600 text-white hover:bg-emerald-500" : "bg-zinc-900 text-white hover:bg-zinc-800"
                }`}
              >
                {o.pick}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">How we picked the best fit</p>
        <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
          At your scale ($1.4M GMV/yr, multi-state, growing), Shopify Tax beats the CPA on speed and beats Avalara on cost-to-fit. The tiebreaker is <span className="font-medium text-zinc-900">hours returned per month</span> — the surface that puts threshold alerts in your admin saves more of your weekends than the cheaper option.
        </p>
      </div>
    </main>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-zinc-500">{k}</span>
      <span className="font-medium text-zinc-900 text-right">{v}</span>
    </div>
  );
}
