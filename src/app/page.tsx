import Link from "next/link";
import { Brand } from "@/components/ui";

export default function Onboarding() {
  return (
    <main className="bg-figure flex min-h-screen flex-col items-center justify-center px-8 text-center">
      <Brand className="text-5xl" />
      <p className="title-embossed mt-1 text-lg !text-blush">Make a figure?</p>
      <p className="mt-2 text-xs text-brand-dark">Let us regulate your business</p>
      <Link href="/sign-up" className="mt-24 w-full rounded-full bg-blush px-6 py-2.5 font-display text-sm font-extrabold uppercase text-white shadow-soft">
        Get started
      </Link>
    </main>
  );
}
