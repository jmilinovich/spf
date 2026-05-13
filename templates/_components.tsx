"use client";
// templates/_components.tsx
//
// SPF component kit. A thin layer over shadcn primitives plus SPF-specific
// compositions that aren't in any library.
//
// What comes from shadcn (in `components/ui/*`):
//   - Button (we wrap as PrimaryButton / SecondaryButton)
//   - Switch (we wrap as Toggle with title+sub structure)
//   - Input (used inline by Conversation templates)
//
// What stays custom here:
//   - Card — our padding/spacing is opinionated; shadcn Card has 7 subcomponents we don't need
//   - Eyebrow — SPF persona-context header, not in any library
//   - StatusBadge — 4 semantic tones (warn/accent/signal/neutral), not in shadcn's brand-shaped variants
//   - EscapeLink — the trust-signal "go back to the old way" affordance
//   - Step — SPF-specific Sequential mid-flow item

import type { Persona } from "./_personas";
import { Button as ShadcnButton } from "@/components/ui/button";
import { Switch as ShadcnSwitch } from "@/components/ui/switch";

// Card — default frame for any chunk of content. Custom (shadcn's Card has subcomponents we skip).
export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-zinc-200 bg-white shadow-sm p-6 ${className}`}>
      {children}
    </div>
  );
}

// Eyebrow — persona-context header every shape opens with. SPF-specific.
export function Eyebrow({
  surface,
  persona,
  right,
}: {
  surface: string;
  persona: Persona;
  right?: React.ReactNode;
}) {
  const org = persona.role.includes(", ") ? persona.role.split(", ")[1] : persona.role;
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">{surface}</p>
        <p className="mt-1 text-sm text-zinc-700">
          <span className="font-medium text-zinc-900">{org}</span> · {persona.name} · {persona.context}
        </p>
      </div>
      {right}
    </header>
  );
}

// PrimaryButton — wraps shadcn Button, default variant.
// Keeps our zinc-900 aesthetic via className override; gets shadcn's a11y + focus behavior for free.
export function PrimaryButton({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <ShadcnButton
      onClick={onClick}
      className={`h-9 px-4 bg-zinc-900 text-white hover:bg-zinc-800 ${className}`}
    >
      {children}
    </ShadcnButton>
  );
}

// SecondaryButton — wraps shadcn Button, outline variant.
export function SecondaryButton({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <ShadcnButton
      variant="outline"
      onClick={onClick}
      className={`h-9 px-4 border-zinc-300 text-zinc-700 bg-white hover:bg-zinc-50 ${className}`}
    >
      {children}
    </ShadcnButton>
  );
}

// EscapeLink — the trust-signal "go back to the old way." Custom (it's a styled text link).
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

// StatusBadge — 4 semantic tones. Custom (shadcn Badge has brand-shaped variants, not semantic).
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

// Step — numbered item with label + sublabel + who. SPF-specific Sequential mid-flow item.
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
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-zinc-900">{title}</p>
        <p className="mt-0.5 text-sm text-zinc-600">{sub}</p>
        <p className="mt-1 text-xs text-zinc-500">{who}</p>
      </div>
    </li>
  );
}

// Toggle — labelled on/off, wraps shadcn Switch.
// Gets keyboard focus, aria-checked, role="switch" semantics for free.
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
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-zinc-900">{title}</p>
        <p className="mt-0.5 text-sm text-zinc-600">{sub}</p>
      </div>
      <ShadcnSwitch
        checked={on}
        onCheckedChange={onChange}
        className="shrink-0 data-[state=checked]:bg-emerald-500"
      />
    </div>
  );
}
