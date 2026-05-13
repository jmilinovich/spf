"use client";
import { useState } from "react";
import { defaultPersona } from "@/templates/_personas";

// Sequential — a one-shot win. Three views switched via in-component state.
// Use when GOAL.md's press release describes "I set it up once, I got X back."

type View = "default" | "midflow" | "done";

const persona = defaultPersona;
const weeks = [3.1, 5.4, 4.7, 6.2];
const max = Math.max(...weeks);

export default function Page() {
  const [view, setView] = useState<View>("default");

  return (
    <main className="mx-auto max-w-2xl px-6 py-16 space-y-6">
      <Eyebrow surface="Threshold Anticipation" />

      {view === "default" && (
        <>
          <Card>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Approaching nexus</p>
                <p className="mt-2 text-5xl font-semibold tracking-tight tabular-nums">47</p>
                <p className="mt-1 text-sm text-zinc-600">days until you cross Pennsylvania&apos;s $100,000 threshold at your current pace ($97,840 YTD).</p>
              </div>
              <Badge>Action recommended</Badge>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-zinc-700">
              Once you cross a state&apos;s economic-nexus threshold, you have to register, collect, and file sales tax there. Pennsylvania is next. Setting up now takes about 15 minutes; waiting means reconciling back-owed tax later.
            </p>
          </Card>
          <Row>
            <Primary onClick={() => setView("midflow")}>Set this up — 15 minutes</Primary>
            <Escape>Remind me when I cross →</Escape>
          </Row>
        </>
      )}

      {view === "midflow" && (
        <>
          <Card>
            <p className="text-sm text-zinc-600">Registering for sales tax in Pennsylvania. <span className="font-medium text-zinc-900">~15 minutes</span>, most of it waiting on the state.</p>
            <ol className="mt-5 space-y-4">
              <Step n={1} t="Confirm business details" sub="EIN and Cincinnati address on file. Confirm or edit." who="You · 1 min" />
              <Step n={2} t="File registration with PA DOR" sub="We submit on your behalf. Usually same-day response." who="Shopify · 2 min, then waiting" />
              <Step n={3} t="Turn on tax collection for PA orders" sub="Right rate per ZIP, no code." who="Shopify · automatic" />
              <Step n={4} t="Enroll in automated filing" sub="Next return filed on time, right schedule." who="You · 30 sec" />
            </ol>
          </Card>
          <Row>
            <Primary onClick={() => setView("done")}>Confirm and continue</Primary>
            <Escape onClick={() => setView("default")}>Go back to the manual process →</Escape>
          </Row>
        </>
      )}

      {view === "done" && (
        <>
          <Card>
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Hours returned this month</p>
            <p className="mt-2 text-5xl font-semibold tracking-tight tabular-nums">{weeks.reduce((a, b) => a + b, 0).toFixed(1)}</p>
            <p className="mt-1 text-sm text-zinc-600">Pennsylvania is on autopilot. Filing next due Oct 20.</p>
            <div className="mt-6 grid grid-cols-4 gap-3">
              {weeks.map((h, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-24 flex items-end"><div className="w-full rounded-md bg-emerald-100" style={{ height: `${(h / max) * 100}%` }} /></div>
                  <p className="text-xs text-zinc-500">Week {i + 1}</p>
                  <p className="text-xs font-medium text-zinc-700 tabular-nums">{h.toFixed(1)}h</p>
                </div>
              ))}
            </div>
          </Card>
          <Card><p className="text-sm text-zinc-700"><span className="font-medium">Next on the watchlist:</span> Texas, around 92 days out at current pace.</p></Card>
        </>
      )}
    </main>
  );
}

function Eyebrow({ surface }: { surface: string }) {
  return (
    <header>
      <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{surface}</p>
      <p className="mt-1 text-sm text-zinc-700"><span className="font-medium text-zinc-900">{persona.role.split(", ")[1] ?? persona.role}</span> · {persona.name} · {persona.context}</p>
    </header>
  );
}
function Card({ children }: { children: React.ReactNode }) { return <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6">{children}</div>; }
function Row({ children }: { children: React.ReactNode }) { return <div className="flex items-center justify-between">{children}</div>; }
function Badge({ children }: { children: React.ReactNode }) { return <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">{children}</span>; }
function Primary({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) { return <button onClick={onClick} className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors">{children}</button>; }
function Escape({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) { return <button onClick={onClick} className="text-sm text-zinc-500 underline hover:text-zinc-700 transition-colors">{children}</button>; }
function Step({ n, t, sub, who }: { n: number; t: string; sub: string; who: string }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-medium text-zinc-700">{n}</span>
      <div className="flex-1">
        <p className="text-sm font-medium text-zinc-900">{t}</p>
        <p className="mt-0.5 text-sm text-zinc-600">{sub}</p>
        <p className="mt-1 text-xs text-zinc-500">{who}</p>
      </div>
    </li>
  );
}
