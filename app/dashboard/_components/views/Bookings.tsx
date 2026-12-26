"use client";

import Link from "next/link";
import { useState } from "react";
import { Ban, CalendarX, Check, ChefHat, CircleCheckBig, CreditCard, Eye, Truck, X } from "lucide-react";
import type { Booking } from "@/types/dashboard";
import type { DashboardRole } from "../shared/dashboard-config";
import { Badge, Confirm, Panel, State, Table, btn, field, ghost, label, taka } from "../ui/kit";
import { act, useApi } from "../ui/useApi";

export const nextStep: Record<string, [string, string]> = {
  confirmed: ["preparation", "Start preparation"],
  preparation: ["in_progress", "Start service"],
  in_progress: ["completed", "Mark completed"],
};

// mode "events" = manager er confirmed events page
const stepIcon = { confirmed: ChefHat, preparation: Truck, in_progress: CircleCheckBig };

export default function Bookings({ role, mode = "all" }: { role: DashboardRole; mode?: "all" | "events" }) {
  const [filters, setFilters] = useState({ search: "", status: "", payment: "", date: "", manager: "" });
  const [confirm, setConfirm] = useState<{ message: string; run: () => void }>();

  const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
  if (mode === "events" && !filters.status) query.set("status", "confirmed,preparation,in_progress,completed");
  const { data = [], loading, error, reload } = useApi<Booking[]>(`/bookings?${query}`);

  const [tab, setTab] = useState("upcoming");
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
  // completed, ongoing (cholche / aj ke), upcoming
  const group = (b: Booking) =>
    b.status === "completed" ? "completed" : b.status === "in_progress" || b.eventDate <= today ? "ongoing" : "upcoming";
  const rows = mode === "events" ? data.filter((b) => group(b) === tab) : data;

  const set = (key: keyof typeof filters) => (e: { target: { value: string } }) =>
    setFilters({ ...filters, [key]: e.target.value });
  const change = (b: Booking, path: string, body: unknown, done: string) =>
    act(`/bookings/${b._id}/${path}`, "PATCH", body, done, reload);

  const statuses = mode === "events" ? ["confirmed", "preparation", "in_progress", "completed"]
    : ["pending", "confirmed", "preparation", "in_progress", "completed", "rejected", "cancelled"];

  const actions = (b: Booking) => (
    <div className="flex flex-wrap gap-2 md:flex-nowrap md:whitespace-nowrap">
      <Link href={`/dashboard/${role}/bookings/${b._id}`} className={ghost}><Eye size={14} />View</Link>
      {role === "manager" && b.status === "pending" && (
        <>
          <button className={ghost} onClick={() => change(b, "status", { status: "confirmed" }, "Booking accepted")}><Check size={14} />Accept</button>
          <button className={ghost} onClick={() => setConfirm({ message: "Reject this booking request?",
            run: () => change(b, "status", { status: "rejected" }, "Booking rejected") })}><X size={14} />Reject</button>
        </>
      )}
      {role === "manager" && nextStep[b.status] && (
        <button className={ghost} onClick={() => setConfirm({ message: `${nextStep[b.status][1]} for ${b.customerName}?`,
          run: () => change(b, "status", { status: nextStep[b.status][0] }, "Event updated") })}>
          <StepIcon status={b.status} />{nextStep[b.status][1]}
        </button>
      )}
      {((role === "customer" && b.status === "pending") ||
        (role === "admin" && b.paymentStatus !== "paid" && !["cancelled", "rejected"].includes(b.status))) && (
        <button className={ghost} onClick={() => setConfirm({ message: "Cancel this booking? This cannot be undone.",
          run: () => change(b, "cancel", {}, "Booking cancelled") })}><Ban size={14} />Cancel</button>
      )}
      {role === "customer" && b.status === "completed" && !["paid", "refunded"].includes(b.paymentStatus ?? "") && (
        <Link href={`/dashboard/customer/bookings/${b._id}`} className={`${btn} !h-9`}><CreditCard size={14} />Pay now</Link>
      )}
    </div>
  );

  return (
    <Panel title={mode === "events" ? "Confirmed events" : role === "customer" ? "My bookings" : role === "manager" ? "Booking requests" : "All bookings"}>
      <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {role !== "customer" && <input aria-label="Customer name" placeholder="Search customer" value={filters.search} onChange={set("search")} className={field} />}
        <select aria-label="Booking status" value={filters.status} onChange={set("status")} className={field}>
          <option value="">All statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
        {role === "admin" && (
          <>
            <select aria-label="Payment status" value={filters.payment} onChange={set("payment")} className={field}>
              <option value="">All payments</option>
              {["unpaid", "pending", "paid", "failed", "refunded"].map((s) => <option key={s} value={s}>{label(s)}</option>)}
            </select>
            <input aria-label="Event date" type="date" value={filters.date} onChange={set("date")} className={field} />
            <input aria-label="Manager email" placeholder="Manager email" value={filters.manager} onChange={set("manager")} className={field} />
          </>
        )}
      </div>
      {mode === "events" && (
        <div className="mb-4 flex flex-wrap gap-2">
          {["upcoming", "ongoing", "completed"].map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)} className={tab === t ? btn : ghost}>
              {label(t)} ({data.filter((b) => group(b) === t).length})
            </button>
          ))}
        </div>
      )}
      <State loading={loading} error={error} retry={reload} icon={CalendarX} hint="Try another filter, or check back later." empty={!rows.length && "No bookings found"}>
        <Table head={["Booking", "Event", "Guests", "Total", "Status", "Payment", "Actions"]}
          rows={rows.map((b) => ({ key: b._id, cells: [
            <div key="n"><p className="font-semibold">{b.packageName}</p>
              <p className="text-xs text-muted-foreground">{role === "customer" ? b.businessName : b.customerName}</p>
              {b.issue && role === "admin" && <Badge value="failed" />}</div>,
            <div key="e"><p>{b.eventDate}</p><p className="text-xs text-muted-foreground">{b.eventType} {b.venue}</p></div>,
            b.guests, taka(b.totalPrice), <Badge key="s" value={b.status} />,
            <Badge key="p" value={b.status === "completed" && !["paid", "refunded"].includes(b.paymentStatus ?? "") ? "awaiting_payment" : b.paymentStatus} />,
            actions(b),
          ] }))} />
      </State>
      {confirm && <Confirm message={confirm.message} onYes={confirm.run} onClose={() => setConfirm(undefined)} />}
    </Panel>
  );
}

export function StepIcon({ status }: { status: string }) {
  const Icon = stepIcon[status as keyof typeof stepIcon];
  return Icon ? <Icon size={14} /> : null;
}