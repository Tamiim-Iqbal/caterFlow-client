"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Banknote, CalendarCheck, CheckCircle2, Clock, CreditCard, Package, Store, Users, Wallet } from "lucide-react";
import type { Stats } from "@/types/dashboard";
import type { DashboardRole } from "../shared/dashboard-config";
import { Badge, Bars, Panel, Ranking, State, StatGrid, Table, taka } from "../ui/kit";
import { useApi } from "../ui/useApi";

const greet: Record<DashboardRole, string[]> = {
  customer: ["Welcome back", "Track your events, bookings and payments.", "/dashboard/customer/packages", "Explore packages"],
  manager: ["Your catering business", "Review requests and keep events on schedule.", "/dashboard/manager/bookings", "View requests"],
  admin: ["Platform overview", "Users, packages, bookings and revenue at a glance.", "/dashboard/admin/bookings", "All bookings"],
};

export default function Overview({ role }: { role: DashboardRole }) {
  const { data, loading, error, reload } = useApi<Stats>("/stats");

  const count = (...keys: string[]) =>
    data?.status.filter((s) => keys.includes(s._id)).reduce((sum, s) => sum + s.value, 0) ?? 0;
  const total = data?.status.reduce((sum, s) => sum + s.value, 0) ?? 0;
  const confirmed = count("confirmed", "preparation", "in_progress");
  const completed = count("completed");

  const items = {
    customer: [
      { name: "Total bookings", value: total, icon: CalendarCheck },
      { name: "Pending requests", value: count("pending"), icon: Clock },
      { name: "Confirmed bookings", value: confirmed, icon: CheckCircle2 },
      { name: "Completed events", value: completed, icon: Package },
      { name: "Total amount paid", value: taka(data?.revenue), icon: Wallet },
    ],
    manager: [
      { name: "Catering packages", value: data?.packages ?? 0, icon: Package },
      { name: "Booking requests", value: total, icon: CalendarCheck },
      { name: "Confirmed bookings", value: confirmed, icon: Clock },
      { name: "Completed events", value: completed, icon: CheckCircle2 },
      { name: "Total revenue received", value: taka(data?.revenue), icon: Banknote },
      { name: "Awaiting payment", value: data?.awaiting[0]?.count ?? 0, icon: Wallet },
      { name: "Successful transactions", value: data?.transactions ?? 0, icon: CreditCard },
    ],
    admin: [
      { name: "Customers", value: data?.customers ?? 0, icon: Users },
      { name: "Catering managers", value: data?.managers ?? 0, icon: Store },
      { name: "Catering packages", value: data?.packages ?? 0, icon: Package },
      { name: "Total bookings", value: total, icon: CalendarCheck },
      { name: "Completed events", value: completed, icon: CheckCircle2 },
      { name: "Revenue received", value: taka(data?.revenue), icon: Banknote },
      { name: "Awaiting payment", value: data?.awaiting[0]?.count ?? 0, icon: Wallet },
    ],
  }[role];

  return (
    <State loading={loading && !data} error={error} retry={reload}>
      {data && (
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="relative isolate flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-3xl border border-orange-200 bg-[#fff3e6] p-6 shadow-sm dark:border-amber-300/20 dark:bg-[#1f1a10] sm:p-8">
            <span aria-hidden className="absolute -right-10 -top-16 -z-10 size-56 rounded-full bg-orange-300/40 blur-3xl dark:bg-amber-400/15" />
            <span aria-hidden className="absolute -bottom-20 left-1/3 -z-10 size-48 rounded-full bg-amber-200/60 blur-3xl dark:bg-orange-500/10" />
            <div>
              <h2 className="text-2xl font-extrabold text-stone-900 dark:text-amber-50 sm:text-3xl">{greet[role][0]}</h2>
              <p className="mt-1.5 text-sm text-stone-600 dark:text-amber-100/70">{greet[role][1]}</p>
            </div>
            <Link href={greet[role][2]} className="group inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground shadow-md transition hover:bg-primary-hover">
              {greet[role][3]} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
          <StatGrid items={items} />
          <div className="grid gap-6 lg:grid-cols-2">
            <Bars title="Booking status" data={data.status} />
            <Bars title={role === "customer" ? "Monthly spending" : "Monthly revenue"} data={data.monthly} money />
            {role !== "customer" && <Ranking title="Most popular packages" data={data.popular} unit="bookings" />}
            {role === "admin" && <Ranking title="Bookings per manager" data={data.perManager} unit="bookings" />}
          </div>
          <Panel title="Recent bookings">
            <State loading={false} empty={!data.recent.length && "No bookings yet."}>
              <Table head={["Package", "Customer", "Event date", "Total", "Status"]}
                rows={data.recent.map((b) => ({ key: b._id, cells: [
                  <Link key="l" href={`/dashboard/${role}/bookings/${b._id}`} className="font-semibold hover:text-primary">{b.packageName}</Link>,
                  b.customerName, b.eventDate, taka(b.totalPrice), <Badge key="s" value={b.status} />,
                ] }))} />
            </State>
          </Panel>
        </div>
      )}
    </State>
  );
}