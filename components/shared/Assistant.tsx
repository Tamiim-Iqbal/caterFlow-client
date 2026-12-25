"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Send, X } from "lucide-react";
import { api } from "@/lib/api/home/client";

type Message = { role: "user" | "model"; text: string };

// reply er /packages/<id> gulo clickable
const linkify = (text: string) =>
  text.split(/(\/packages\/[a-f0-9]{24})/).map((part, i) =>
    i % 2 ? <Link key={i} href={part} className="font-semibold underline">View package</Link> : part);

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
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

  return (
    <div className="fixed bottom-5 right-5 z-[70]">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
            className="mb-3 flex h-[28rem] max-h-[70vh] w-[min(90vw,22rem)] flex-col rounded-3xl border border-border bg-card shadow-2xl">
            <h2 className="border-b border-border p-4 font-bold">CaterPro Assistant</h2>
            <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {!messages.length && <p className="text-muted-foreground">Tell me your event type, guest count, budget and food preferences.</p>}
              {messages.map((m, i) => (
                <p key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 ${m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted"}`}>
                  {linkify(m.text)}
                </p>
              ))}
              {busy && <p className="animate-pulse text-muted-foreground">Thinking...</p>}
              {error && <p role="alert" className="text-red-500">{error}</p>}
            </div>
            <form onSubmit={send} className="flex gap-2 border-t border-border p-3">
              <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={1000} aria-label="Message"
                placeholder="Birthday for 80, budget 40,000" className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm" />
              <button disabled={busy} aria-label="Send" className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-50">
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen(!open)} aria-label={open ? "Close assistant" : "Open assistant"}
        className="ml-auto flex size-14 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition hover:scale-105">
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}