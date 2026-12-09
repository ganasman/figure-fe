"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { api } from "@/lib/api";
import { formatMYR } from "@/lib/format";
import type { Receipt } from "@/lib/types";
import { CameraIcon, CloseIcon } from "@/components/Icons";
import { ErrorNote } from "@/components/ui";

export default function InputSales() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipts, setReceipts] = useState<Receipt[] | null>(null);

  async function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setBusy(true); setError(null);
    try { setReceipts((await api.scanReceipts(files)).receipts); }
    catch (err) { setError((err as Error).message); }
    finally { setBusy(false); e.target.value = ""; }
  }

  const total = receipts?.reduce((s, r) => s + r.income, 0) ?? 0;

  return (
    <main className="flex min-h-screen flex-col bg-black px-5 py-6 text-white">
      <header className="flex items-center justify-between text-sm uppercase">
        <span className="flex items-center gap-2"><CameraIcon /> Input sales</span>
        <Link href="/dashboard" aria-label="Close"><CloseIcon /></Link>
      </header>

      <div className="flex-1 py-6">
        {error && <ErrorNote message={error} />}
        {busy && <p className="mt-10 text-center text-sm text-white/80">Reading your receipts…</p>}
        {!busy && !receipts && (
          <p className="mt-10 text-center text-sm text-white/70">Take a photo of today’s sales receipts. We’ll read the items and income and save them for you.</p>
        )}
        {receipts && !busy && (
          <div className="space-y-3">
            <p className="text-xs text-lime">Saved {receipts.length} receipt{receipts.length > 1 ? "s" : ""}</p>
            {receipts.map((r, i) => (
              <article key={r.id} className="rounded-xl bg-white/10 p-3 text-sm">
                <h2 className="font-semibold">Receipt {i + 1}</h2>
                <p className="text-white/80">{r.items.join(", ")}</p>
                <p className="mt-1">Income: {formatMYR(r.income)}</p>
              </article>
            ))}
            <p className="pt-2 text-right text-sm font-semibold">Total: {formatMYR(total)}</p>
          </div>
        )}
      </div>

      {/* capture="environment" opens the rear camera on phones; on desktop it opens a file picker */}
      <input ref={fileRef} type="file" accept="image/*" capture="environment" multiple hidden onChange={onFiles} />
      <button onClick={() => fileRef.current?.click()} disabled={busy}
        className="flex items-center justify-center gap-2 rounded-full bg-lime py-3 text-sm font-semibold text-ink disabled:opacity-60">
        <CameraIcon /> {receipts ? "Scan more receipts" : "Take photo of receipt"}
      </button>
      {receipts && <Link href="/dashboard" className="mt-3 text-center text-xs text-white/70 underline">Back to dashboard</Link>}
    </main>
  );
}
