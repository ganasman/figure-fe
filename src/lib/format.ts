export const formatMYR = (n: number) =>
  new Intl.NumberFormat("en-MY", { style: "currency", currency: "MYR", maximumFractionDigits: 2 }).format(n);

export const formatPct = (n: number) => `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function greeting(d = new Date()) {
  const h = d.getHours();
  return h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening";
}

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-MY", { dateStyle: "medium", timeStyle: "short" });
