"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import type { ExportScope } from "@/lib/types";

export function ExportButton({ scope, month, year, label = "Export to spreadsheet", className = "" }: {
  scope: ExportScope; month: number; year: number; label?: string; className?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setBusy(true); setError(null);
    try {
      const { blob, filename } = await api.exportData(scope, month, year);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = filename; a.click();
      URL.revokeObjectURL(url);
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <div className={className}>
      <button onClick={run} disabled={busy}
        className="w-full rounded-full bg-white/70 px-4 py-2 font-display text-[10px] font-extrabold uppercase text-brand shadow-soft disabled:opacity-60">
        {busy ? "Preparing file…" : label}
      </button>
      {error && <p role="alert" className="mt-2 text-xs text-red-700">{error}</p>}
    </div>
  );
}
