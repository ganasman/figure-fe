"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatMYR } from "@/lib/format";
import { ErrorNote, Panel, Skeleton } from "@/components/ui";
import { MonthYear } from "@/components/MonthYear";
import { PieChart } from "@/components/PieChart";
import { ExportButton } from "@/components/ExportButton";

export default function ProfitCalculator() {
  const now = new Date();
  const [{ month, year }, setMY] = useState({ month: now.getMonth() + 1, year: now.getFullYear() });
  const { data, error, loading } = useAsync(() => api.profit(month, year), [month, year]);

  return (
    <Panel title="Profit calculator">
      <MonthYear month={month} year={year} onChange={(m, y) => setMY({ month: m, year: y })} />
      <div className="mt-4">
        {error && <ErrorNote message={error} />}
        {loading || !data ? <Skeleton className="h-64" /> : (
          <>
            <PieChart data={[
              { label: "Revenue", value: data.revenue, color: "#4f5be0" },
              { label: "Cost", value: data.cost, color: "#f4e45c" },
              { label: "Profit", value: data.profit, color: "#c98ff0" },
            ]} />
            <p className="mt-4 font-display text-base font-extrabold uppercase text-brand">Profit: {formatMYR(data.profit)}</p>
          </>
        )}
      </div>
      <ExportButton className="mt-4" scope="summary" month={month} year={year} label="Export profit & sales" />
    </Panel>
  );
}
