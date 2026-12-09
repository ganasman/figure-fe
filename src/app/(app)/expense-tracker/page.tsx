"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatMYR } from "@/lib/format";
import { ErrorNote, Panel, Skeleton } from "@/components/ui";
import { MonthYear } from "@/components/MonthYear";
import { PieChart } from "@/components/PieChart";
import { ExportButton } from "@/components/ExportButton";

const COLORS: Record<string, string> = {
  Salary: "#f4e45c", Suppliers: "#d92f4a", Fees: "#4a1f8f", Marketing: "#2f6fd9", Others: "#2fa84f",
};
const FALLBACK = "#999999";

export default function ExpenseTracker() {
  const now = new Date();
  const [{ month, year }, setMY] = useState({ month: now.getMonth() + 1, year: now.getFullYear() });
  const { data, error, loading } = useAsync(() => api.expenses(month, year), [month, year]);

  return (
    <Panel title="Expense tracker">
      <MonthYear month={month} year={year} onChange={(m, y) => setMY({ month: m, year: y })} />
      <div className="mt-4">
        {error && <ErrorNote message={error} />}
        {loading || !data ? <Skeleton className="h-64" /> : (
          <>
            <PieChart donut data={data.breakdown.map((b) => ({ label: b.category, value: b.amount, color: COLORS[b.category] ?? FALLBACK }))} />
            <p className="mt-4 font-display text-base font-extrabold uppercase text-brand">Total expenses: {formatMYR(data.total)}</p>
          </>
        )}
      </div>
      <ExportButton className="mt-4" scope="expenses" month={month} year={year} label="Export expenses" />
    </Panel>
  );
}
