"use client";
import { useState } from "react";
import { defaultPersona } from "@/templates/_personas";

// Conversation — back-and-forth. The user asks, the system answers, they refine.
// Use when GOAL.md's press release describes "I ask, it answers in my voice."

const persona = defaultPersona;

const seed = [
  {
    who: "system",
    body: `Hey ${persona.name.split(" ")[0]} — tax copilot grounded on ${persona.role.split(", ")[1] ?? persona.role}. I can see your filings, registrations, and YTD sales by state. What's on your mind?`,
  },
  { who: "user", body: "Do I need to register in Texas yet?" },
  {
    who: "system",
    body:
      "Not yet. Texas threshold is $500K and you've done $284K there YTD. At your current pace (~$31K/mo to TX), you'll hit it around April 2027. I'll page you 60 days out.\n\nWorth noting: Texas counts gross, so promo codes and refunds don't reduce your number. Want me to also flag the smaller-state thresholds you're closer to?",
  },
];

const suggested = ["Yes, show the smaller states", "What changed in PA law this quarter?", "Set Oct 25 filing reminder"];

export default function Page() {
  const [msgs, setMsgs] = useState(seed);
  const [draft, setDraft] = useState("");

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setMsgs([...msgs, { who: "user", body: t }, { who: "system", body: "Working on that…" }]);
    setDraft("");
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-10 pb-32 space-y-6">
      <header>
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">Tax copilot · grounded on {persona.role.split(", ")[1] ?? persona.role}</p>
        <p className="mt-1 text-sm text-zinc-700"><span className="font-medium text-zinc-900">{persona.name}</span> · {persona.context}</p>
      </header>

      <div className="space-y-3">
        {msgs.map((msg, i) => (
          <div key={i} className={`flex ${msg.who === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                msg.who === "user" ? "bg-zinc-900 text-white" : "bg-white border border-zinc-200 text-zinc-800"
              }`}
            >
              {msg.body}
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-50 via-zinc-50 to-transparent pt-6 pb-4">
        <div className="mx-auto max-w-2xl px-6 space-y-3">
          <div className="flex flex-wrap gap-2">
            {suggested.map((s) => (
              <button key={s} onClick={() => setDraft(s)} className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs text-zinc-700 hover:bg-zinc-50">
                {s}
              </button>
            ))}
          </div>
          <div className="flex gap-2 rounded-xl border border-zinc-300 bg-white shadow-sm p-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask anything about your taxes…"
              className="flex-1 bg-transparent px-2 py-1.5 text-sm focus:outline-none"
              onKeyDown={(e) => e.key === "Enter" && send(draft)}
            />
            <button
              onClick={() => send(draft)}
              className="rounded-lg bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
