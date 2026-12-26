"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Ban, Check, CreditCard, Send, X } from "lucide-react";
import { api } from "@/lib/api/home/client";
import type { Booking } from "@/types/dashboard";
import type { DashboardRole } from "../shared/dashboard-config";
import { Badge, Confirm, Panel, State, btn, field, ghost, label, taka } from "../ui/kit";
import { act, useApi } from "../ui/useApi";
import { StepIcon, nextStep } from "./Bookings";

// package details page er moto menu
const courses = [
  { title: "Appetizer", types: ["appetizer"] },
  { title: "Main course", types: ["main_course"] },
  { title: "Side dish", types: ["side_dish"] },
  { title: "Dessert & beverage", types: ["dessert", "beverage"] },
];

const steps = ["pending", "confirmed", "preparation", "in_progress", "completed"];
const stepColors = ["bg-amber-500", "bg-sky-500", "bg-violet-500", "bg-blue-600", "bg-teal-500"];

export default function BookingDetail({ role }: { role: DashboardRole }) {
  const { id } = useParams<{ id: string }>();
  const { data: b, loading, error, reload } = useApi<Booking>(`/bookings/${id}`);
  const [paying, setPaying] = useState(false);
  const returned = useSearchParams().get("payment") === "success";

  // Stripe theke ferar por (ba pending thakle) server diye verify
  const needsVerify = role === "customer" && (returned || b?.paymentStatus === "pending");
  useEffect(() => {
    if (!needsVerify) return;
    api<{ status: string } | null>("/payments/verify", "POST", { bookingId: id })
      .then((r) => {
        if (r?.status === "paid") {
          toast.success("Payment successful", { id: "paid" });
          reload();
        }
      })
      .catch((e: Error) => toast.error(e.message));
  }, [needsVerify, id, reload]);

  const [ask, setAsk] = useState<{ message: string; path: string; body: object; done: string }>();

  const pay = async () => {
    setPaying(true);
    try {
      const { url } = await api<{ url: string }>("/payments/checkout", "POST", { bookingId: id });
      window.location.assign(url);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Payment failed");
      setPaying(false);
    }
  };

  const send = (path: string, method: string, message: string) => (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    act(`/bookings/${id}/${path}`, method, Object.fromEntries(new FormData(form)), message, () => { form.reset(); reload(); });
  };

  return (
    <State loading={loading && !b} error={error} retry={reload}>
      {b && (
        <div className="space-y-6">
          <Panel title={b.packageName} action={<div className="flex gap-2"><Badge value={b.status} /><Badge value={b.paymentStatus} /></div>}>
            {steps.includes(b.status) && (
              <ol aria-label="Event progress" className="mb-6 flex gap-2">
                {steps.map((s, i) => {
                  const done = i <= steps.indexOf(b.status);
                  return (
                    <li key={s} className="flex-1 text-center text-xs font-semibold">
                      <div className={`mb-2 flex h-7 items-center justify-center rounded-full transition-colors ${done ? `${stepColors[i]} text-white` : "bg-muted"}`}>
                        {done ? <Check size={14} /> : i + 1}
                      </div>
                      <span className="hidden sm:block">{label(s)}</span>
                    </li>
                  );
                })}
              </ol>
            )}
            <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Customer", `${b.customerName}, ${b.phone}`], ["Email", b.customerEmail], ["Caterer", b.businessName ?? b.managerEmail],
                ["Event type", b.eventType ?? "-"], ["Event date", b.eventDate], ["Venue", b.venue], ["Guests", b.guests],
                ["Price per person", taka(b.pricePerPerson ?? b.totalPrice / b.guests)], ["Total amount", taka(b.totalPrice)],
                ["Special instructions", b.note || "None"],
              ].map(([k, v]) => (
                <div key={k}><dt className="text-muted-foreground">{k}</dt><dd className="break-words font-semibold">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              {role === "customer" && b.status === "completed" && !["paid", "refunded"].includes(b.paymentStatus ?? "") && (
                <button onClick={pay} disabled={paying} className={btn}><CreditCard size={16} />{paying ? "Opening payment..." : `Pay ${taka(b.totalPrice)}`}</button>
              )}
              {role === "manager" && b.status === "pending" && ["confirmed", "rejected"].map((s) => (
                <button key={s} className={s === "confirmed" ? btn : ghost}
                  onClick={() => s === "confirmed"
                    ? act(`/bookings/${id}/status`, "PATCH", { status: s }, "Booking accepted", reload)
                    : setAsk({ message: "Reject this booking request?", path: "status", body: { status: s }, done: "Booking rejected" })}>
                  {s === "confirmed" ? <><Check size={14} />Accept</> : <><X size={14} />Reject</>}
                </button>
              ))}
              {role === "customer" && b.status === "pending" && (
                <button className={ghost} onClick={() => setAsk({ message: "Cancel this booking request?", path: "cancel", body: {}, done: "Booking cancelled" })}>
                  <Ban size={14} />Cancel request
                </button>
              )}
              {role === "manager" && nextStep[b.status] && (
                <button className={btn} onClick={() => act(`/bookings/${id}/status`, "PATCH", { status: nextStep[b.status][0] }, "Event updated", reload)}>
                  <StepIcon status={b.status} />{nextStep[b.status][1]}
                </button>
              )}
            </div>
          </Panel>

          {ask && <Confirm message={ask.message} onClose={() => setAsk(undefined)}
            onYes={() => act(`/bookings/${id}/${ask.path}`, "PATCH", ask.body, ask.done, reload)} />}

          <Panel title="Payment information">
            <p className="text-sm">{taka(b.totalPrice)} <Badge value={b.paymentStatus} /></p>
            <p className="mt-2 text-sm text-muted-foreground">The full amount is payable after the event is completed.</p>
          </Panel>

          <Panel title="Menu">
            <State loading={false} empty={!b.menuItems?.length && "Menu was not saved for this booking."}>
              <div className="gap-3 sm:columns-2">
                {courses.map(({ title, types }) => {
                  const items = types.flatMap((type) => b.menuItems?.filter((m) => m.foodCategory === type) ?? []);
                  if (!items.length) return null;
                  return (
                    <div key={title} className="mb-3 break-inside-avoid rounded-2xl border border-border bg-background p-4">
                      <h3 className="inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-bold">{title}</h3>
                      <ul className="mt-2 divide-y divide-border">
                        {items.map((m) => (
                          <li key={m.name} className="py-2 last:pb-0">
                            <p className="text-sm font-bold">{m.name}</p>
                            <p className="text-xs leading-5 text-muted-foreground">{m.description}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </State>
          </Panel>

          {b.issue && (
            <Panel title="Reported issue">
              <p className="text-sm">{b.issue}</p>
              {role === "admin" && <button className={`${ghost} mt-3`} onClick={() => act(`/bookings/${id}/issue`, "PATCH", {}, "Issue resolved", reload)}><Check size={14} />Mark resolved</button>}
            </Panel>
          )}
          {role === "customer" && !b.issue && (
            <Panel title="Report a problem">
              <form onSubmit={send("issue", "PATCH", "Issue reported")} className="flex flex-col gap-3 sm:flex-row">
                <input name="issue" required maxLength={500} aria-label="Problem" placeholder="Describe the problem" className={field} />
                <button className={btn}><Send size={14} />Report</button>
              </form>
            </Panel>
          )}
          {role === "customer" && b.paymentStatus === "paid" && !b.reviewed && (
            <Panel title="Review this event">
              <form onSubmit={send("review", "POST", "Review submitted")} className="space-y-3">
                <select name="rating" aria-label="Rating" defaultValue="5" className={field}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}
                </select>
                <textarea name="text" required maxLength={500} aria-label="Review" rows={3} placeholder="How was the food and service?" className={field} />
                <button className={btn}><Send size={14} />Submit review</button>
              </form>
            </Panel>
          )}
        </div>
      )}
    </State>
  );
}