import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

export function Brand({ className = "" }: { className?: string }) {
  return <h1 className={`title-embossed text-4xl ${className}`}>FIGURE</h1>;
}

export function PinkButton({ className = "", ...p }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...p}
      className={`w-full rounded-full bg-blush px-6 py-2.5 font-display text-sm font-extrabold uppercase tracking-wide text-white shadow-soft transition active:translate-y-px disabled:opacity-60 ${className}`}
    />
  );
}

export function TextField({ label, ...p }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <input
      aria-label={label}
      placeholder={label.toUpperCase()}
      {...p}
      className="w-full rounded-lg border border-brand/40 bg-white px-3 py-2 text-xs tracking-wide text-brand-dark placeholder:text-brand/50"
    />
  );
}

export function Select({ label, className = "", ...p }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <select
      aria-label={label}
      {...p}
      className={`rounded-full bg-brand-card px-4 py-1.5 font-display text-xs font-extrabold text-ink shadow-soft ${className}`}
    />
  );
}

export function Panel({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/60 bg-brand-card/70 p-4">
      {title && <h2 className="mb-3 font-display text-lg font-extrabold uppercase text-brand">{title}</h2>}
      {children}
    </section>
  );
}

export function ErrorNote({ message }: { message: string }) {
  return <p role="alert" className="rounded-lg bg-white/70 p-3 text-sm text-red-700">{message}</p>;
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-white/50 ${className}`} />;
}
