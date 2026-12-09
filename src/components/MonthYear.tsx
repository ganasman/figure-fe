"use client";
import { MONTHS } from "@/lib/format";
import { Select } from "./ui";

export function MonthYear({ month, year, onChange }: { month: number; year: number; onChange: (m: number, y: number) => void }) {
  const thisYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => thisYear - i);
  return (
    <div className="flex gap-3">
      <Select label="Month" value={month} onChange={(e) => onChange(Number(e.target.value), year)}>
        {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
      </Select>
      <Select label="Year" value={year} onChange={(e) => onChange(month, Number(e.target.value))}>
        {years.map((y) => <option key={y} value={y}>{y}</option>)}
      </Select>
    </div>
  );
}
