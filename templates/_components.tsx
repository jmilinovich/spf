"use client";
// templates/_components.tsx
//
// Shared component kit for the 7 shape templates. Implements DESIGN.md's
// component vocabulary as actual TypeScript components instead of leaving
// the vocabulary as a description that templates inline-redefine.
//
// Templates import what they need from here. The kit is small and
// composes-don't-expand — when a template needs something not in here,
// the template defines it inline rather than growing the kit.

import type { Persona } from "./_personas";

// Card — default frame for any chunk of content.
export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-zinc-200 bg-white shadow-sm p-6 ${className}`}>
      {children}
    </div>
  );
}

// Eyebrow — the persona-context header that every shape opens with.
// Pass a `surface` label (what this page is) and the `persona`.
// Pass `right` for shape-specific affordances (e.g., Dashboard's refresh button).
export function Eyebrow({
  surface,
  persona,
  right,
}: {
  surface: string;
  persona: Persona;
  right?: React.ReactNode;
}) {
  // Persona.role looks like "owner, Connect Roasters" — show the org if present, else the full role.
  const org = persona.role.includes(", ") ? persona.role.split(", ")[1] : persona.role;
  return (
    <header className="flex items-end justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{surface}</p>
        <p className="mt-1 text-sm text-zinc-700">
          <span className="font-medium text-zinc-900">{org}</span> · {persona.name} · {persona.context}
        </p>
      </div>
      {right}
    </header>
  );
}

// PrimaryButton — the action affordance.
export function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
    >
      {children}
    </button>
  );
}

// SecondaryButton — the alternative. Lighter weight, white background.
export function SecondaryButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
    >
      {children}
    </button>
  );
}

// EscapeLink — the "go back to the old way" affordance. Always available in flows > 1 step.
export function EscapeLink({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-sm text-zinc-500 underline hover:text-zinc-700 transition-colors"
    >
      {children}
    </button>
  );
}

// StatusBadge — small pill with label. Four tones.
export function StatusBadge({
  tone = "neutral",
  children,
}: {
  tone?: "warn" | "accent" | "signal" | "neutral";
  children: React.ReactNode;
}) {
  const classes = {
    warn: "bg-amber-50 text-amber-800 border-amber-200",
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    signal: "bg-red-50 text-red-700 border-red-200",
    neutral: "bg-zinc-50 text-zinc-700 border-zinc-200",
  }[tone];
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${classes}`}>
      {children}
    </span>
  );
}

// Step — numbered item with label + sublabel + who-does-it.
export function Step({
  n,
  title,
  sub,
  who,
}: {
  n: number;
  title: string;
  sub: string;
  who: string;
}) {
  return (
    <li className="flex gap-4">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-medium text-zinc-700">
        {n}
      </span>
      <div className="flex-1">
        <p className="text-sm font-medium text-zinc-900">{title}</p>
        <p className="mt-0.5 text-sm text-zinc-600">{sub}</p>
        <p className="mt-1 text-xs text-zinc-500">{who}</p>
      </div>
    </li>
  );
}

// Toggle — labelled on/off control.
export function Toggle({
  on,
  onChange,
  title,
  sub,
}: {
  on: boolean;
  onChange: () => void;
  title: string;
  sub: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-zinc-900">{title}</p>
        <p className="mt-0.5 text-sm text-zinc-600">{sub}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
          on ? "bg-emerald-500" : "bg-zinc-200"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            on ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
