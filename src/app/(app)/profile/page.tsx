"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { ExportButton } from "@/components/ExportButton";
import { MonthYear } from "@/components/MonthYear";

export default function Profile() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const now = new Date();
  const [{ month, year }, setMY] = useState({ month: now.getMonth() + 1, year: now.getFullYear() });
  const row = "w-full rounded-md border border-brand/30 bg-white px-3 py-2 text-left text-xs uppercase text-brand-dark";
  return (
    <div className="rounded-2xl bg-white/90 p-4">
      <h2 className="mb-4 text-center text-sm uppercase text-brand-dark">Profile</h2>
      <div className="space-y-3">
        <p className={row}>{user?.companyName}</p>
        <p className={row}>{user?.email}</p>
      </div>

      <section className="mt-6 rounded-xl bg-brand-card/60 p-3">
        <h3 className="mb-1 text-sm font-semibold text-brand-dark">Export your data</h3>
        <p className="mb-3 text-xs text-brand-dark">Sales, expenses, inventory and profit summary for the month you pick, in one spreadsheet.</p>
        <MonthYear month={month} year={year} onChange={(m, y) => setMY({ month: m, year: y })} />
        <ExportButton className="mt-3" scope="all" month={month} year={year} label="Export all data" />
      </section>

      <button className={`${row} mt-4`} onClick={() => { signOut(); router.replace("/sign-in"); }}>Log out</button>
    </div>
  );
}
