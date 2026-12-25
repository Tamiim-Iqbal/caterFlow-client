"use client";

import { api } from "@/lib/api/home/client";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";

const field = "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm";

export default function ContactForm() {
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      await api("/contact", "POST", Object.fromEntries(new FormData(form)));
      toast.success("Message sent");
      form.reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Message not sent");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 rounded-3xl border border-border bg-[#f3f8f4] p-6 dark:bg-card">
      <input name="name" required maxLength={100} aria-label="Name" placeholder="Your name" className={field} />
      <input name="email" type="email" required aria-label="Email" placeholder="Email" className={field} />
      <textarea name="message" required maxLength={1000} rows={5} aria-label="Message" placeholder="Message" className={field} />
      <button disabled={busy} className="h-11 w-full cursor-pointer rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60">
        {busy ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}