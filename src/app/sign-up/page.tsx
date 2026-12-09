"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Brand, ErrorNote, PinkButton, TextField } from "@/components/ui";

export default function SignUp() {
  const { signUp } = useAuth();
  const router = useRouter();
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(null);
    try { await signUp(company, email, password); router.replace("/dashboard"); }
    catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <main className="bg-figure flex min-h-screen flex-col items-center justify-center px-6">
      <Brand className="mb-6" />
      <form onSubmit={submit} className="w-full space-y-3 rounded-3xl bg-white/90 p-6 shadow-soft">
        <h2 className="title-embossed text-center text-2xl">SIGN UP</h2>
        <TextField label="Company name" required value={company} onChange={(e) => setCompany(e.target.value)} />
        <TextField label="Enter e-mail" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        <TextField label="Enter password" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
        {error && <ErrorNote message={error} />}
        <PinkButton type="submit" disabled={busy}>{busy ? "Creating…" : "Create account"}</PinkButton>
      </form>
      <p className="mt-4 text-[10px] uppercase text-brand-dark">
        Already have an account? <Link href="/sign-in" className="font-bold underline">Sign in</Link>
      </p>
    </main>
  );
}
