"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { greeting } from "@/lib/format";
import { CameraIcon, HomeIcon, ChatIcon } from "@/components/Icons";


const ACTIONS = [
  { href: "/profit-calculator", label: "Profit calculator" },
  { href: "/expense-tracker", label: "Expense tracker" },
  { href: "/inventory", label: "Inventory" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const path = usePathname();

  useEffect(() => { if (!loading && !user) router.replace("/sign-in"); }, [loading, user, router]);

  // The input-sales screen is full screen, without the shell.
  if (path === "/input-sales" || path === "/ai-chat") return <>{children}</>;
  if (loading || !user) return <div className="bg-figure-app min-h-screen" />;

  return (
    <div className="bg-figure-app flex min-h-screen flex-col px-4 pb-6 pt-5">
      <header className="mb-3 flex items-start justify-between">
        <p className="font-serif text-[11px] leading-tight text-brand-dark">{greeting()},<br />{user.companyName}</p>
        <div className="flex items-center gap-3">
          {path !== "/dashboard" && (
            <Link href="/dashboard" aria-label="Home" className="text-brand-dark"><HomeIcon /></Link>
          )}
          <Link href="/ai-chat" aria-label="Ask the business assistant" className="grid h-9 w-9 place-items-center rounded-full bg-lime text-ink">
            <ChatIcon />
          </Link>
        </div>
      </header>
      <Link href="/profile" className="mb-4 block rounded-full bg-ink py-1 text-center font-display text-[10px] font-extrabold uppercase text-white">
        Profile
      </Link>

      <main className="flex-1">{children}</main>

      <nav aria-label="Actions" className="mt-5">
        <p className="mb-2 text-sm text-brand-dark">Actions</p>
        <div className="grid grid-cols-3 gap-2">
          {ACTIONS.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              aria-current={path === a.href ? "page" : undefined}
              className={`rounded-md px-1 py-2 text-center font-display text-[9px] font-extrabold uppercase text-brand aria-[current=page]:bg-white/60 ${path === a.href ? "" : "bg-white/30"}`}
            >
              {a.label}
            </Link>
          ))}
        </div>
      </nav>

      <Link href="/input-sales" className="mt-4 flex items-center justify-between rounded-full bg-ink py-1.5 pl-16 pr-1.5 text-[10px] font-semibold uppercase text-white">
        <span>Input sales</span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-ink"><CameraIcon /></span>
      </Link>
    </div>
  );
}
