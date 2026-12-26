"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { Check, Inbox, X, type LucideIcon } from "lucide-react";

export const panel = "rounded-3xl border border-border bg-[#f3f8f4] p-5 shadow-sm dark:bg-card sm:p-6";
export const field =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/25 dark:focus:border-foreground/60";
export const btn =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-60";
export const ghost =
  "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border px-4 text-xs font-semibold transition hover:border-primary hover:text-primary disabled:opacity-50";

export const taka = (n = 0) => `৳${n.toLocaleString("en-US")}`;
export const label = (s = "") => s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

// protita status er nijer color: [badge, bar/dot]
const tones: Record<string, [string, string]> = {
  pending: ["bg-amber-500/15 text-amber-800 dark:text-amber-300", "bg-amber-500"],
  confirmed: ["bg-sky-500/15 text-sky-800 dark:text-sky-300", "bg-sky-500"],
  preparation: ["bg-violet-500/15 text-violet-800 dark:text-violet-300", "bg-violet-500"],
  in_progress: ["bg-blue-600/15 text-blue-800 dark:text-blue-300", "bg-blue-600"],
  completed: ["bg-teal-500/15 text-teal-800 dark:text-teal-300", "bg-teal-500"],
  paid: ["bg-emerald-500/15 text-emerald-800 dark:text-emerald-300", "bg-emerald-500"],
  approved: ["bg-emerald-500/15 text-emerald-800 dark:text-emerald-300", "bg-emerald-500"],
  active: ["bg-emerald-500/15 text-emerald-800 dark:text-emerald-300", "bg-emerald-500"],
  unpaid: ["bg-orange-500/15 text-orange-800 dark:text-orange-300", "bg-orange-500"],
  awaiting_payment: ["bg-orange-500/15 text-orange-800 dark:text-orange-300", "bg-orange-500"],
  rejected: ["bg-rose-500/15 text-rose-800 dark:text-rose-300", "bg-rose-500"],
  inactive: ["bg-rose-500/15 text-rose-800 dark:text-rose-300", "bg-rose-500"],
  failed: ["bg-red-600/15 text-red-800 dark:text-red-300", "bg-red-600"],
  cancelled: ["bg-slate-500/15 text-slate-700 dark:text-slate-300", "bg-slate-500"],
  hidden: ["bg-slate-500/15 text-slate-700 dark:text-slate-300", "bg-slate-500"],
  refunded: ["bg-fuchsia-500/15 text-fuchsia-800 dark:text-fuchsia-300", "bg-fuchsia-500"],
};

export function Badge({ value = "unpaid" }: { value?: string }) {
  const [badge, dot] = tones[value] ?? ["bg-primary-soft text-brand-text", "bg-primary"];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${badge}`}>
      <span className={`size-1.5 rounded-full ${dot}`} />
      {label(value)}
    </span>
  );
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
export function State({ loading, error, empty, hint, icon: Icon = Inbox, retry, children }: {
  loading: boolean; error?: string; empty?: string | false; hint?: string; icon?: LucideIcon;
  retry?: () => void; children: ReactNode;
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
  if (empty)
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-background/60 px-4 py-10 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-primary-soft text-primary ring-8 ring-primary-soft/40">
          <Icon size={28} aria-hidden />
        </span>
        <p className="mt-5 font-bold">{empty}</p>
        {hint && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{hint}</p>}
      </motion.div>
    );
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

const accents = [
  ["bg-orange-500/15 text-orange-600 dark:text-orange-300", "bg-orange-500"],
  ["bg-emerald-500/15 text-emerald-600 dark:text-emerald-300", "bg-emerald-500"],
  ["bg-sky-500/15 text-sky-600 dark:text-sky-300", "bg-sky-500"],
  ["bg-violet-500/15 text-violet-600 dark:text-violet-300", "bg-violet-500"],
  ["bg-amber-500/15 text-amber-600 dark:text-amber-300", "bg-amber-500"],
  ["bg-rose-500/15 text-rose-600 dark:text-rose-300", "bg-rose-500"],
];

export function StatGrid({ items }: { items: { name: string; value: string | number; icon: LucideIcon }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map(({ name, value, icon: Icon }, i) => {
        const [tile, bar] = accents[i % accents.length];
        return (
          <motion.div key={name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
            className={`${panel} group relative overflow-hidden transition-shadow hover:shadow-lg`}>
            <span className={`absolute inset-y-5 left-0 w-1.5 rounded-r-full ${bar}`} />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-muted-foreground">{name}</p>
                <p className="mt-2 truncate text-3xl font-extrabold">{value}</p>
              </div>
              <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 ${tile}`}>
                <Icon size={22} />
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function Bars({ title, data, money }: { title: string; data: { _id: string; value: number }[]; money?: boolean }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const sum = data.reduce((total, d) => total + d.value, 0);
  const show = (n: number) => (money ? taka(n) : n);

  return (
    <Panel title={title} action={<span className="rounded-full bg-background px-3 py-1 text-xs font-bold">Total {show(sum)}</span>}>
      <State loading={false} empty={!data.length && "No data yet"} hint="This chart fills up as bookings come in.">
        {money ? (
          <div className="flex h-52 items-end gap-3">
            {data.map((d) => (
              <div key={d._id} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2 text-xs">
                <strong className="truncate">{show(d.value)}</strong>
                <motion.div className="w-full max-w-12 rounded-t-xl bg-primary" initial={{ height: 0 }}
                  animate={{ height: `${(d.value / max) * 75}%` }} transition={{ duration: 0.7, ease: "easeOut" }} />
                <span className="text-muted-foreground">{d._id}</span>
              </div>
            ))}
          </div>
        ) : (
          <ul className="space-y-4">
            {data.map((d) => (
              <li key={d._id} className="text-sm">
                <div className="mb-1.5 flex justify-between gap-3">
                  <span className="truncate font-medium">{label(d._id)}</span>
                  <strong>{d.value}</strong>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-muted">
                  <motion.div className={`h-full rounded-full ${tones[d._id]?.[1] ?? "bg-primary"}`} initial={{ width: 0 }}
                    animate={{ width: `${(d.value / max) * 100}%` }} transition={{ duration: 0.7, ease: "easeOut" }} />
                </div>
              </li>
            ))}
          </ul>
        )}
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
        <button onClick={onClose} className={ghost}><X size={14} />Keep as is</button>
        <button onClick={() => { onYes(); onClose(); }} className={btn}><Check size={15} />Yes, continue</button>
      </div>
    </Modal>
  );
}

const rankColors = ["bg-orange-500", "bg-violet-500", "bg-sky-500", "bg-emerald-500", "bg-rose-500"];

export function Ranking({ title, data, unit }: { title: string; data: { _id: string; value: number }[]; unit: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <Panel title={title}>
      <State loading={false} empty={!data.length && "No data yet"} hint="Rankings appear once bookings come in.">
        <ol className="space-y-3">
          {data.map((d, i) => (
            <motion.li key={d._id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3 transition hover:-translate-y-0.5 hover:shadow-md">
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white ${rankColors[i % rankColors.length]}`}>
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                  <span className="truncate font-semibold">{d._id}</span>
                  <span className="shrink-0 text-xs text-muted-foreground"><strong className="text-base text-foreground">{d.value}</strong> {unit}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div className={`h-full rounded-full ${rankColors[i % rankColors.length]}`} initial={{ width: 0 }}
                    animate={{ width: `${(d.value / max) * 100}%` }} transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }} />
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </State>
    </Panel>
  );
}