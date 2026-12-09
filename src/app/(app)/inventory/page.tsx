"use client";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { ErrorNote, Panel, Skeleton } from "@/components/ui";
import { ExportButton } from "@/components/ExportButton";

export default function Inventory() {
  const { data, error, loading } = useAsync(() => api.inventory(), []);
  return (
    <Panel title="Current inventory">
      {error && <ErrorNote message={error} />}
      {loading || !data ? <Skeleton className="h-64" /> : data.length === 0 ? (
        <p className="py-10 text-center text-sm text-brand-dark">No products yet. Products appear here once your sales are recorded.</p>
      ) : (
        <table className="w-full text-sm text-brand-dark">
          <thead>
            <tr className="border-b border-white/70 text-left text-[11px]"><th className="py-2 font-semibold">Product</th><th className="py-2 text-right font-semibold">Stock</th></tr>
          </thead>
          <tbody>
            {data.map((i) => (
              <tr key={i.id} className="border-b border-white/40">
                <td className="py-2">{i.name}</td>
                <td className={`py-2 text-right tabular-nums ${i.stock <= 10 ? "font-semibold text-red-700" : ""}`}>{i.stock === 0 ? "Out of stock" : i.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <ExportButton className="mt-4" scope="inventory" month={new Date().getMonth() + 1} year={new Date().getFullYear()} label="Export inventory" />
    </Panel>
  );
}
