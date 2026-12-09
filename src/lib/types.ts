export type Period = "all" | "day" | "week" | "month" | "year";

export interface User { id: string; companyName: string; email: string }
export interface AuthResponse { token: string; user: User }

export interface Metric { amount: number; changePct: number }
export interface DashboardData {
  period: Period;
  revenue: Metric;
  profit: Metric;
  unitsSold: { count: number; changePct: number };
  updatedAt: string; // ISO date
}

export interface ProfitSummary { month: number; year: number; revenue: number; cost: number; profit: number }
export interface ExpenseItem { category: string; amount: number }
export interface ExpenseSummary { month: number; year: number; total: number; breakdown: ExpenseItem[] }
export interface InventoryItem { id: string; name: string; stock: number }

export interface Receipt { id: string; items: string[]; income: number }
export interface ScanResult { receipts: Receipt[] }

export type ExportScope = "all" | "summary" | "sales" | "expenses" | "inventory";

export interface ChatMetric { label: string; value: string; changePct?: number }
export interface ChatReply {
  id: string;
  label?: string;      // small tag above the headline, e.g. "Weekly sales"
  headline?: string;   // e.g. "Revenue is up this week"
  text: string;        // main answer (required)
  metrics?: ChatMetric[];
  source?: string;     // e.g. "Sales dashboard"
}
export type ChatMessage =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; reply: ChatReply };
