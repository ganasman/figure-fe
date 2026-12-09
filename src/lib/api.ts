import type {
  AuthResponse, DashboardData, ExpenseSummary, ExportScope, InventoryItem, Period, ProfitSummary, ScanResult, User, ChatReply
} from "./types";
import { buildMockCsv, mockDashboard, mockExpenses, mockInventory, mockProfit, mockScan, mockChatReply } from "./mock";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";
const TOKEN_KEY = "figure_token";

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export const tokenStore = {
  get: () => (typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY)),
  set: (t: string) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

const wait = <T,>(v: T, ms = 400) => new Promise<T>((r) => setTimeout(() => r(v), ms));

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const token = tokenStore.get();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");

  const res = await fetch(`${BASE}${path}`, { ...init, headers });
  if (!res.ok) {
    // TODO: adjust once the backend error format is final
    const body = await res.json().catch(() => null);
    throw new ApiError(res.status, body?.message ?? "Something went wrong. Please try again.");
  }
  return res.json() as Promise<T>;
}

export const api = {
  signIn: (email: string, password: string): Promise<AuthResponse> =>
    USE_MOCK
      ? wait({ token: "mock-token", user: { id: "1", companyName: "Kedai Maju", email } })
      : request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),

  signUp: (companyName: string, email: string, password: string): Promise<AuthResponse> =>
    USE_MOCK
      ? wait({ token: "mock-token", user: { id: "1", companyName, email } })
      : request("/auth/register", { method: "POST", body: JSON.stringify({ companyName, email, password }) }),

  me: (): Promise<User> =>
    USE_MOCK ? wait({ id: "1", companyName: "Kedai Maju", email: "owner@kedaimaju.my" }, 150) : request("/auth/me"),

  dashboard: (period: Period): Promise<DashboardData> =>
    USE_MOCK ? wait(mockDashboard(period)) : request(`/dashboard?period=${period}`),

  profit: (month: number, year: number): Promise<ProfitSummary> =>
    USE_MOCK ? wait(mockProfit(month, year)) : request(`/reports/profit?month=${month}&year=${year}`),

  expenses: (month: number, year: number): Promise<ExpenseSummary> =>
    USE_MOCK ? wait(mockExpenses(month, year)) : request(`/reports/expenses?month=${month}&year=${year}`),

  inventory: (): Promise<InventoryItem[]> =>
    USE_MOCK ? wait(mockInventory) : request("/inventory"),

  // Uploads receipt photo(s); backend runs OCR, saves the sales, returns the parsed receipts.
  scanReceipts: (files: File[]): Promise<ScanResult> => {
    if (USE_MOCK) return wait(mockScan, 1500);
    const form = new FormData();
    files.forEach((f) => form.append("images", f));
    return request("/sales/scan", { method: "POST", body: form });
  },

  // Downloads a spreadsheet. The backend should answer with an .xlsx file (one sheet per section).
  exportData: async (scope: ExportScope, month: number, year: number): Promise<{ blob: Blob; filename: string }> => {
    const mm = String(month).padStart(2, "0");
    if (USE_MOCK) {
      await wait(null, 600);
      return { blob: new Blob([buildMockCsv(scope, month, year)], { type: "text/csv;charset=utf-8" }), filename: `figure-${scope}-${year}-${mm}.csv` };
    }
    const headers = new Headers();
    const token = tokenStore.get();
    if (token) headers.set("Authorization", `Bearer ${token}`);
    const res = await fetch(`${BASE}/export?scope=${scope}&month=${month}&year=${year}&format=xlsx`, { headers });
    if (!res.ok) throw new ApiError(res.status, "Couldn’t export your data. Please try again.");
    return { blob: await res.blob(), filename: `figure-${scope}-${year}-${mm}.xlsx` };
  },

   chat: (message: string): Promise<ChatReply> =>
    USE_MOCK ? wait(mockChatReply(message), 900) : request("/ai/chat", { method: "POST", body: JSON.stringify({ message }) }),
};
