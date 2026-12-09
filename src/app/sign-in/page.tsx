"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Brand, ErrorNote, PinkButton, TextField } from "@/components/ui";

export default function SignIn() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(null);
    try { await signIn(email, password); router.replace("/dashboard"); }
    catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <main className="bg-figure flex min-h-screen flex-col items-center justify-center px-6">
      <Brand className="mb-6" />
      <form onSubmit={submit} className="w-full space-y-3 rounded-3xl bg-brand-card/80 p-6 shadow-soft">
        <h2 className="title-embossed text-center text-2xl">SIGN IN</h2>
        <TextField label="Enter e-mail" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        <TextField label="Enter password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        {error && <ErrorNote message={error} />}
        <PinkButton type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</PinkButton>
      </form>
      <p className="mt-4 text-[10px] uppercase text-brand-dark">
        Don’t have an account? <Link href="/sign-up" className="font-bold underline">Sign up</Link>
      </p>
    </main>
  );
}
