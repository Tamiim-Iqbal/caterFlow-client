"use client";

import Link from "next/link";
import { Banknote, CalendarCheck, CheckCircle2, Clock, CreditCard, Package, Store, Users, Wallet } from "lucide-react";
import type { Stats } from "@/types/dashboard";
import type { DashboardRole } from "../shared/dashboard-config";
import { Badge, Bars, Panel, State, StatGrid, Table, taka } from "../ui/kit";
import { useApi } from "../ui/useApi";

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
          <StatGrid items={items} />
          <div className="grid gap-6 lg:grid-cols-2">
            <Bars title="Booking status" data={data.status} />
            <Bars title={role === "customer" ? "Monthly spending" : "Monthly revenue"} data={data.monthly} money />
            {role !== "customer" && <Bars title="Most popular packages" data={data.popular} />}
            {role === "admin" && <Bars title="Bookings per manager" data={data.perManager} />}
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