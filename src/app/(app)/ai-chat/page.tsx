"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import type { ChatMessage, ChatReply } from "@/lib/types";
import { BackIcon, BarsIcon, CopyIcon, SendIcon, SparkleIcon } from "@/components/Icons";

const INK = "text-[#1a1640]";

function replyToText(r: ChatReply) {
  return [r.headline, r.text, ...(r.metrics ?? []).map((m) => `${m.label}: ${m.value}`)].filter(Boolean).join("\n");
}

function Avatar() {
  return <span className="grid h-6 w-6 place-items-center rounded-lg bg-lime text-[#2d1f7a]"><SparkleIcon /></span>;
}

function Welcome() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#2d1f7a] p-5 text-white">
      <svg aria-hidden className="absolute -right-10 -top-10 h-44 w-44 opacity-30" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="0.4">
        <circle cx="50" cy="50" r="30" /><circle cx="50" cy="50" r="40" /><circle cx="50" cy="50" r="50" />
      </svg>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-lime text-[#2d1f7a]"><SparkleIcon /></span>
      <p className="relative mt-4 text-[10px] font-semibold uppercase tracking-wider text-white/80">Your AI business assistant</p>
      <h2 className="relative mt-1 font-serif text-3xl leading-tight">What would you like to know?</h2>
      <p className="relative mt-3 text-sm text-white/80">Get answers about your sales, stock, and expenses in one place.</p>
    </section>
  );
}

function AssistantMessage({ reply }: { reply: ChatReply }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(replyToText(reply)); setCopied(true); setTimeout(() => setCopied(false), 1500); }
    catch { /* clipboard unavailable */ }
  }
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-2"><Avatar /><span className={`text-xs font-semibold ${INK}`}>Business assistant</span></div>
      <article className="rounded-2xl bg-[#f7f6ff] p-4">
        {reply.label && <p className="text-[10px] font-semibold uppercase tracking-wider text-brand">{reply.label}</p>}
        {reply.headline && <h3 className={`mt-1 text-xl font-bold ${INK}`}>{reply.headline}</h3>}
        <p className={`${reply.headline ? "mt-1 text-[#5b587a]" : INK} text-sm`}>{reply.text}</p>
        {reply.metrics && reply.metrics.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {reply.metrics.map((m) => (
              <div key={m.label} className="rounded-xl bg-[#e9e6fb] p-3">
                <p className="text-xs text-[#5b587a]">{m.label}</p>
                <p className={`text-lg font-bold ${INK}`}>{m.value}</p>
                {m.changePct !== undefined && (
                  <p className={`text-xs font-medium ${m.changePct >= 0 ? "text-green-700" : "text-red-700"}`}>
                    {m.changePct >= 0 ? "↑" : "↓"} {Math.abs(m.changePct).toFixed(1)}%
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
        {reply.source && (
          <p className="mt-3 flex items-center gap-1.5 border-t border-[#dcd9f3] pt-3 text-[11px] text-[#5b587a]"><BarsIcon /> {reply.source}</p>
        )}
      </article>
      <button onClick={copy} className="mt-2 flex items-center gap-1.5 px-1 text-[11px] text-[#4a4670]"><CopyIcon /> {copied ? "Copied" : "Copy"}</button>
    </div>
  );
}

export default function AiChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, busy]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setInput(""); setError(null); setBusy(true);
    setMessages((m) => [...m, { id: `u-${Date.now()}`, role: "user", text }]);
    try {
      const reply = await api.chat(text);
      setMessages((m) => [...m, { id: reply.id, role: "assistant", reply }]);
    } catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <main className="flex h-[100dvh] flex-col bg-[#c4c0f5]">
      <header className="flex shrink-0 items-center gap-3 px-4 pb-3 pt-5">
        <Link href="/dashboard" aria-label="Back" className={`grid h-10 w-10 place-items-center rounded-full bg-white ${INK}`}><BackIcon /></Link>
        <div className={INK}><p className="text-sm font-bold leading-tight">Business assistant</p><p className="text-[11px] leading-tight">AI chat</p></div>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-4" aria-live="polite">
        {messages.length === 0 ? <Welcome /> : (
          <>
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-wider text-[#4a4670]">
              <span className="h-px flex-1 bg-[#4a4670]/30" />Today<span className="h-px flex-1 bg-[#4a4670]/30" />
            </div>
            {messages.map((m) => m.role === "user" ? (
              <div key={m.id} className="flex justify-end">
                <p className="max-w-[80%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-sm text-white">{m.text}</p>
              </div>
            ) : <AssistantMessage key={m.id} reply={m.reply} />)}
          </>
        )}
        {busy && (
          <div><div className="mb-1.5 flex items-center gap-2"><Avatar /><span className={`text-xs font-semibold ${INK}`}>Business assistant</span></div>
            <p className="inline-block rounded-2xl bg-[#f7f6ff] px-4 py-3 text-sm text-[#5b587a]">Looking at your numbers…</p></div>
        )}
        {error && <p role="alert" className="rounded-xl bg-white/80 p-3 text-sm text-red-700">{error}</p>}
        <div ref={endRef} />
      </div>

      <footer className="shrink-0 px-4 pb-4 pt-2">
        <form onSubmit={send} className="flex items-center rounded-full bg-[#1a1640] py-1.5 pl-5 pr-1.5">
          <input value={input} onChange={(e) => setInput(e.target.value)} aria-label="Message" placeholder="Ask about your business…"
            className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/60 focus:outline-none" />
          <button type="submit" disabled={!input.trim() || busy} aria-label="Send"
            className="grid h-10 w-10 place-items-center rounded-full bg-lime text-[#1a1640] disabled:opacity-50"><SendIcon /></button>
        </form>
        <p className="mt-2 text-center text-[11px] text-[#4a4670]">AI can make mistakes. Check important figures.</p>
      </footer>
    </main>
  );
}
