"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUp, ChefHat, RotateCcw, Sparkles, X } from "lucide-react";
import { api } from "@/lib/api/home/client";

type Message = { role: "user" | "model"; text: string };

const suggestions = [
  "Birthday for 80 guests, budget 40,000 BDT",
  "Show me wedding packages",
  "How does payment work?",
];

// reply er /packages/<id> gulo button, ar **bold** mark muche dey
const format = (text: string) =>
  text.replace(/\*\*/g, "").split(/(\/packages\/[a-f0-9]{24})/).map((part, i) =>
    i % 2 ? (
      <Link key={i} href={part}
        className="my-1 inline-flex items-center gap-1 rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-brand-text transition hover:gap-2">
        View package <ArrowRight size={12} />
      </Link>
    ) : part);

function BotIcon({ className = "size-7" }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground ${className}`}>
      <ChefHat size={15} aria-hidden />
    </span>
  );
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy, error, open]);

  const send = async (value: string) => {
    const text = value.trim();
    if (!text || busy) return;
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    setError("");
    try {
      const { reply } = await api<{ reply: string }>("/assistant", "POST", { messages: next });
      setMessages([...next, { role: "model", text: reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setMessages(messages);
      setInput(text);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="fixed bottom-20 right-5 z-[70] sm:bottom-16 sm:right-8" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <AnimatePresence>
        {open && (
          <motion.section aria-label="CaterPro Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }} transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="mb-3 flex h-[32rem] max-h-[calc(100dvh-11rem)] w-[min(calc(100vw-2.5rem),24rem)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-(--shadow-pop)">
            <header className="flex items-center gap-3 border-b border-border bg-[#fff3e6] px-4 py-3.5 dark:bg-[#1f1a10]">
              <BotIcon className="size-10" />
              <div className="min-w-0 flex-1">
                <h2 className="font-bold leading-tight">CaterPro Assistant</h2>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-2 rounded-full bg-emerald-400" /> Ready to help plan your event
                </p>
              </div>
              {messages.length > 0 && (
                <button onClick={() => { setMessages([]); setError(""); }} disabled={busy} aria-label="New chat"
                  className="cursor-pointer rounded-full p-2 hover:bg-primary-soft disabled:opacity-40"><RotateCcw size={16} /></button>
              )}
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="cursor-pointer rounded-full p-2 hover:bg-primary-soft">
                <X size={18} />
              </button>
            </header>

            <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto bg-background p-4 text-sm">
              {!messages.length && !busy && (
                <div className="flex flex-col items-center pt-3 text-center">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <Sparkles size={26} />
                  </span>
                  <p className="mt-3 text-base font-extrabold">What are you planning?</p>
                  <p className="mt-1 text-xs text-muted-foreground">Tell me the event, guests, budget and food preferences.</p>
                  <div className="mt-4 w-full space-y-2">
                    {suggestions.map((s, i) => (
                      <motion.button key={s} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}
                        onClick={() => send(s)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-border bg-card px-4 py-2.5 text-left text-xs font-semibold transition hover:border-primary">
                        {s}
                        <ArrowRight size={14} className="shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex items-end gap-2 ${m.role === "user" ? "justify-end" : ""}`}>
                  {m.role === "model" && <BotIcon />}
                  <p className={`max-w-[80%] whitespace-pre-wrap break-words px-4 py-2.5 leading-6 ${m.role === "user"
                    ? "rounded-2xl rounded-br-md bg-primary text-primary-foreground"
                    : "rounded-2xl rounded-bl-md border border-border bg-card"}`}>
                    {format(m.text)}
                  </p>
                </motion.div>
              ))}

              {busy && (
                <div role="status" aria-label="Assistant is typing" className="flex items-end gap-2">
                  <BotIcon />
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="size-2 rounded-full bg-primary"
                        animate={{ y: [0, -5, 0] }} transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }} />
                    ))}
                  </div>
                </div>
              )}
              {error && <p role="alert" className="rounded-2xl bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-300">{error}</p>}
              <div ref={end} />
            </div>

            <form onSubmit={submit} className="flex items-center gap-2 border-t border-border bg-card p-3">
              <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={1000} aria-label="Message"
                placeholder="Type your message..." className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm" />
              <button disabled={busy || !input.trim()} aria-label="Send"
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:bg-primary-hover active:scale-90 disabled:cursor-not-allowed disabled:opacity-40">
                <ArrowUp size={18} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="relative ml-auto w-fit">
        {/* halka pulse, chat bondho thakle */}
        {!open && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-primary/20 [animation-duration:2.5s] motion-reduce:hidden" />}
        <motion.button onClick={() => setOpen(!open)} aria-label={open ? "Close assistant" : "Open assistant"} aria-expanded={open}
          initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ y: -3 }} whileTap={{ scale: 0.94 }}
          className={`relative flex h-14 cursor-pointer items-center justify-center gap-2.5 rounded-full border border-orange-200 bg-white/90 text-stone-900 shadow-[0_12px_32px_-10px_rgba(194,65,12,0.45)] backdrop-blur-md transition-colors hover:border-primary dark:border-amber-300/25 dark:bg-card/90 dark:text-amber-50 dark:shadow-[0_12px_32px_-10px_rgba(251,191,36,0.35)] ${open ? "w-14" : "pl-2 pr-2 sm:pr-5"}`}>
          {open ? <X size={22} /> : (
            <>
              <span className="relative flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <ChefHat size={21} />
                <Sparkles size={11} className="absolute -right-0.5 -top-0.5 text-amber-500 dark:text-amber-100" />
              </span>
              <span className="hidden text-left leading-tight sm:block">
                <span className="block text-sm font-bold">Ask CaterFlow AI</span>
                
              </span>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}