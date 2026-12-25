"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { X, type LucideIcon } from "lucide-react";

export const panel = "rounded-3xl border border-border bg-[#f3f8f4] p-5 dark:bg-card sm:p-6";
export const field =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/25 dark:focus:border-foreground/60";
export const btn =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-60";
export const ghost =
  "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border px-4 text-xs font-semibold transition hover:border-primary hover:text-primary disabled:opacity-50";

export const taka = (n = 0) => `৳${n.toLocaleString("en-US")}`;
export const label = (s = "") => s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

export function Badge({ value = "unpaid" }: { value?: string }) {
  const tone = ["paid", "completed", "approved", "active"].includes(value)
    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
    : ["rejected", "cancelled", "failed", "inactive", "hidden", "refunded"].includes(value)
      ? "bg-red-500/15 text-red-700 dark:text-red-300"
      : "bg-primary-soft text-brand-text";
  return <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${tone}`}>{label(value)}</span>;
}

export function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className={panel}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

// loading / error / empty ek jaygay
export function State({ loading, error, empty, retry, children }: {
  loading: boolean; error?: string; empty?: string | false; retry?: () => void; children: ReactNode;
}) {
  if (loading)
    return (
      <div role="status" aria-label="Loading" className="space-y-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-14 animate-pulse rounded-2xl bg-muted" />)}
      </div>
    );
  if (error)
    return (
      <div role="alert" className="py-8 text-center">
        <p className="text-sm text-red-500">{error}</p>
        {retry && <button onClick={retry} className={`${ghost} mt-3`}>Try again</button>}
      </div>
    );
  if (empty) return <p className="py-10 text-center text-sm text-muted-foreground">{empty}</p>;
  return <>{children}</>;
}

export function Table({ head, rows }: { head: string[]; rows: { key: string; cells: ReactNode[] }[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground">
            {head.map((h) => <th key={h} className="px-3 py-3 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-border/60 transition-colors last:border-0 hover:bg-primary-soft/40">
              {row.cells.map((cell, i) => <td key={i} className="px-3 py-3">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatGrid({ items }: { items: { name: string; value: string | number; icon: LucideIcon }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map(({ name, value, icon: Icon }, i) => (
        <motion.div key={name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }} whileHover={{ y: -3 }} className={`${panel} flex items-center gap-4`}>
          <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary"><Icon size={22} /></span>
          <div>
            <p className="text-2xl font-extrabold">{value}</p>
            <p className="text-sm text-muted-foreground">{name}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function Bars({ title, data, money }: { title: string; data: { _id: string; value: number }[]; money?: boolean }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <Panel title={title}>
      <State loading={false} empty={!data.length && "No data yet."}>
        <ul className="space-y-3">
          {data.map((d) => (
            <li key={d._id} className="text-sm">
              <div className="mb-1 flex justify-between gap-3">
                <span className="truncate">{label(d._id)}</span>
                <strong>{money ? taka(d.value) : d.value}</strong>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }}
                  animate={{ width: `${(d.value / max) * 100}%` }} transition={{ duration: 0.6, ease: "easeOut" }} />
              </div>
            </li>
          ))}
        </ul>
      </State>
    </Panel>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title}
      className="m-auto max-h-[90vh] w-[min(94vw,42rem)] rounded-3xl border border-border bg-card p-0 text-foreground backdrop:bg-black/60">
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="cursor-pointer rounded-full p-2 hover:bg-muted"><X size={18} /></button>
        </div>
        {children}
      </motion.div>
    </dialog>
  );
}

export function Confirm({ message, onYes, onClose }: { message: string; onYes: () => void; onClose: () => void }) {
  return (
    <Modal title="Please confirm" onClose={onClose}>
      <p className="text-sm">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onClose} className={ghost}>Keep as is</button>
        <button onClick={() => { onYes(); onClose(); }} className={btn}>Yes, continue</button>
      </div>
    </Modal>
  );
}