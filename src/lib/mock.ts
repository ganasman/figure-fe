import type { DashboardData, ExpenseSummary, InventoryItem, Period, ProfitSummary, ScanResult } from "./types";

const scale: Record<Period, number> = { all: 1, day: 0.02, week: 0.12, month: 0.4, year: 0.85 };

export const mockDashboard = (period: Period): DashboardData => ({
  period,
  revenue: { amount: Math.round(48250 * scale[period]), changePct: 12.4 },
  profit: { amount: Math.round(16400 * scale[period]), changePct: 8.1 },
  unitsSold: { count: Math.round(1000 * scale[period]), changePct: -2.3 },
  updatedAt: new Date().toISOString(),
});

export const mockProfit = (month: number, year: number): ProfitSummary => ({
  month, year, revenue: 5600, cost: 990, profit: 3410,
});

export const mockExpenses = (month: number, year: number): ExpenseSummary => {
  const breakdown = [
    { category: "Salary", amount: 4120 }, { category: "Suppliers", amount: 2820 },
    { category: "Fees", amount: 1790 }, { category: "Marketing", amount: 980 },
    { category: "Others", amount: 290 },
  ];
  return { month, year, breakdown, total: breakdown.reduce((s, b) => s + b.amount, 0) };
};

export const mockInventory: InventoryItem[] = [
  { id: "1", name: "Nasi lemak", stock: 42 },
  { id: "2", name: "Teh tarik", stock: 120 },
  { id: "3", name: "Roti canai", stock: 0 },
  { id: "4", name: "Kopi O", stock: 8 },
];

export const mockScan: ScanResult = {
  receipts: [
    { id: "r1", items: ["Nasi lemak", "Teh tarik"], income: 20 },
    { id: "r2", items: ["Roti canai", "Kopi O", "Kopi O"], income: 12.5 },
  ],
};

const csvRow = (cells: (string | number)[]) =>
  cells.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",");

// Mock-only: the real backend returns an .xlsx file with one sheet per section.
export function buildMockCsv(scope: string, month: number, year: number): string {
  const p = mockProfit(month, year), e = mockExpenses(month, year);
  const sections: Record<string, string[]> = {
    summary: [csvRow(["Summary", `${month}/${year}`]), csvRow(["Revenue", p.revenue]), csvRow(["Cost", p.cost]),
      csvRow(["Profit", p.profit]), csvRow(["Total expenses", e.total])],
    sales: [csvRow(["Date", "Receipt", "Items", "Income (MYR)"]),
      ...mockScan.receipts.map((r) => csvRow([`${year}-${String(month).padStart(2, "0")}-01`, r.id, r.items.join("; "), r.income]))],
    expenses: [csvRow(["Category", "Amount (MYR)"]), ...e.breakdown.map((b) => csvRow([b.category, b.amount]))],
    inventory: [csvRow(["Product", "Stock"]), ...mockInventory.map((i) => csvRow([i.name, i.stock]))],
  };
  const keys = scope === "all" ? Object.keys(sections) : [scope];
  return "\uFEFF" + keys.map((k) => sections[k].join("\n")).join("\n\n");
}

export const mockChatReply = (question: string): import("./types").ChatReply => {
  const q = question.toLowerCase();
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  if (/stock|inventory|restock/.test(q))
    return { id, label: "Inventory", headline: "2 products need restocking",
      text: "Kopi O is running low (8 left) and Roti canai is out of stock.", source: "Inventory · Example data" };
  if (/week|sales|revenue|income/.test(q))
    return { id, label: "Weekly sales", headline: "Revenue is up this week",
      text: "You brought in RM 12,480, up 8.4% from last week.",
      metrics: [{ label: "Revenue", value: "RM 12,480", changePct: 8.4 }, { label: "Orders", value: "186", changePct: 6.9 }],
      source: "Sales dashboard · Example data" };
  return { id, text: "I can answer questions about your sales, stock and expenses. Try asking “How were sales this week?”" };
};
