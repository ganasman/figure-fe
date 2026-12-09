"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDateTime, formatMYR, formatPct } from "@/lib/format";
import type { Period } from "@/lib/types";
import { ErrorNote, Skeleton } from "@/components/ui";

const PERIODS: { value: Period; label: string; title: string }[] = [
  { value: "all", label: "All", title: "Total" },
  { value: "day", label: "Days", title: "Daily" },
  { value: "week", label: "Weeks", title: "Weekly" },
  { value: "month", label: "Months", title: "Monthly" },
  { value: "year", label: "Years", title: "Yearly" },
];

export default function Dashboard() {
  const [period, setPeriod] = useState<Period>("all");
  const { data, error, loading } = useAsync(() => api.dashboard(period), [period]);
  const p = PERIODS.find((x) => x.value === period)!;

  return (
    <div>
      <p className="mb-2 text-xs text-brand-dark">Business overview</p>
      <div role="tablist" aria-label="Period" className="mb-4 flex gap-1.5">
        {PERIODS.map((x) => (
          <button
            key={x.value} role="tab" aria-selected={period === x.value} onClick={() => setPeriod(x.value)}
            className={`flex-1 rounded-md py-1 text-[10px] ${period === x.value ? "bg-lime font-semibold text-ink" : "bg-white text-brand-dark"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      {error && <ErrorNote message={error} />}
      {loading || !data ? (
        <Skeleton className="h-52" />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-brand-card/70">
          <div className="bg-gradient-to-br from-brand to-[#8b7cf6] p-4 text-white">
            <p className="text-sm">{p.title} sales revenue</p>
            <p className="mt-1 text-4xl font-semibold">{formatMYR(data.revenue.amount)}</p>
            <p className="mt-1 text-[11px]">{formatPct(data.revenue.changePct)} vs previous {p.value === "all" ? "period" : p.value}</p>
            <p className="mt-3 text-[10px] opacity-80">Latest update: {formatDateTime(data.updatedAt)}</p>
          </div>
          <div className="grid grid-cols-2">
            <div className="border-r border-white/50 p-3">
              <p className="text-[10px] uppercase text-brand-dark">{p.title} profit</p>
              <p className="text-2xl font-semibold text-brand">{formatMYR(data.profit.amount)}</p>
              <p className="text-[10px] text-brand-dark">{formatPct(data.profit.changePct)}</p>
            </div>
            <div className="p-3">
              <p className="text-[10px] uppercase text-brand-dark">Units sold</p>
              <p className="text-3xl font-semibold text-brand">{data.unitsSold.count.toLocaleString("en-MY")}</p>
              <p className="text-[10px] text-brand-dark">{formatPct(data.unitsSold.changePct)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
