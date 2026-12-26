"use client";

import Link from "next/link";
import { useState } from "react";
import type { DashboardRole } from "../shared/dashboard-config";
import type { Payment, Stats } from "@/types/dashboard";
import type { Booking } from "@/types/dashboard";
import { Badge, Confirm, Modal, Panel, State, StatGrid, Table, field, ghost, label, taka } from "../ui/kit";
import { act, useApi } from "../ui/useApi";
import { Banknote, Clock, CreditCard, Eye, PartyPopper, ReceiptText, Undo2 } from "lucide-react";

export default function Payments({ role }: { role: DashboardRole }) {
  const list = useApi<Payment[]>("/payments");
  const stats = useApi<Stats>("/stats");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState<Payment>();
  const [refund, setRefund] = useState<Payment>();
  const rows = (list.data ?? []).filter((p) => !status || p.status === status);
  const awaiting = stats.data?.awaiting[0];
  const completed = useApi<Booking[]>("/bookings?status=completed");
  const unpaid = completed.data?.filter((b) => !["paid", "refunded"].includes(b.paymentStatus ?? "")) ?? [];

  return (
    <div className="space-y-6">
      {role !== "customer" && (
        <StatGrid items={[
          { name: "Revenue received", value: taka(stats.data?.revenue), icon: Banknote },
          { name: "Successful transactions", value: stats.data?.transactions ?? 0, icon: CreditCard },
          { name: `Pending from ${awaiting?.count ?? 0} completed events`, value: taka(awaiting?.amount), icon: Clock },
        ]} />
      )}
      <Panel title="Awaiting payment">
        <State loading={completed.loading} error={completed.error} retry={completed.reload} icon={PartyPopper} hint="Completed events that still need payment will appear here." empty={!unpaid.length && "Nothing is waiting for payment"}>
          <Table head={["Package", "Customer", "Event date", "Amount", ""]}
            rows={unpaid.map((b) => ({ key: b._id, cells: [
              b.packageName, b.customerName, b.eventDate, taka(b.totalPrice),
              <Link key="v" href={`/dashboard/${role}/bookings/${b._id}`} className={ghost}>{role === "customer" ? <><CreditCard size={14} />Pay</> : <><Eye size={14} />View</>}</Link>,
            ] }))} />
        </State>
      </Panel>
      <Panel title={role === "admin" ? "Transactions" : role === "customer" ? "Payment history" : "Payment records"}
        action={
          <select aria-label="Transaction status" value={status} onChange={(e) => setStatus(e.target.value)} className={`${field} !w-auto`}>
            <option value="">All statuses</option>
            {["paid", "pending", "failed", "refunded"].map((s) => <option key={s} value={s}>{label(s)}</option>)}
          </select>
        }>
        <State loading={list.loading} error={list.error} retry={list.reload} icon={ReceiptText} hint="Payments appear here after a completed event is paid." empty={!rows.length && "No payments yet"}>
          <Table head={["Customer", "Manager", "Amount", "Method", "Status", "Actions"]}
            rows={rows.map((p) => ({ key: p._id, cells: [
              p.customerName ?? p.customerId, p.managerId, taka(p.amount), label(p.paymentMethod), <Badge key="s" value={p.status} />,
              <div key="a" className="flex gap-2">
                <button className={ghost} onClick={() => setOpen(p)}><Eye size={14} />View</button>
                {role === "admin" && p.status === "paid" && <button className={ghost} onClick={() => setRefund(p)}><Undo2 size={14} />Refund</button>}
              </div>,
            ] }))} />
        </State>
      </Panel>
      {open && (
        <Modal title="Transaction details" onClose={() => setOpen(undefined)}>
          <dl className="space-y-2 text-sm">
            {[["Transaction ID", open.transactionId], ["Package", open.packageName], ["Amount", taka(open.amount)],
              ["Status", label(open.status)], ["Paid at", open.paidAt ? new Date(open.paidAt).toLocaleString() : "Not paid"]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4"><dt className="text-muted-foreground">{k}</dt><dd className="break-all font-semibold">{v}</dd></div>
            ))}
          </dl>
          <Link href={`/dashboard/${role}/bookings/${open.bookingId}`} className={`${ghost} mt-4`}><Eye size={14} />Open booking</Link>
        </Modal>
      )}
      {refund && (
        <Confirm message={`Refund ${taka(refund.amount)} to ${refund.customerName}?`} onClose={() => setRefund(undefined)}
          onYes={() => act(`/payments/${refund._id}/refund`, "POST", {}, "Payment refunded", () => { list.reload(); stats.reload(); })} />
      )}
    </div>
  );
}