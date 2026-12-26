"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Eye, UserCheck, UserPlus, UserX } from "lucide-react";
import type { CateringPackage } from "@/types/package";
import type { AccountUser, Booking } from "@/types/dashboard";
import { Badge, Confirm, Modal, Panel, State, Table, btn, field, ghost } from "../ui/kit";
import { act, useApi } from "../ui/useApi";

export default function Users({ kind }: { kind: "manager" | "customer" }) {
  const [search, setSearch] = useState("");
  const { data = [], loading, error, reload } = useApi<AccountUser[]>(`/admin/users?${new URLSearchParams({ role: kind, search })}`);
  const [viewing, setViewing] = useState<AccountUser>();
  const [confirm, setConfirm] = useState<{ message: string; run: () => void }>();

  const update = (u: AccountUser, body: object, done: string) => act(`/admin/users/${u._id}`, "PATCH", body, done, reload);
  const addManager = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    act("/admin/managers", "POST", Object.fromEntries(new FormData(form)), "Manager authorized", () => { form.reset(); reload(); });
  };

  return (
    <Panel title={kind === "manager" ? "Catering managers" : "Customers"}>
      {kind === "manager" && (
        <form onSubmit={addManager} className="mb-4 flex flex-col gap-3 sm:flex-row">
          <input name="email" type="email" required aria-label="Email of registered user" placeholder="Email of a registered user" className={field} />
          <button className={`${btn} shrink-0`}><UserPlus size={16} />Authorize manager</button>
        </form>
      )}
      <input aria-label="Search" placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} className={`${field} mb-4 sm:!w-72`} />
      <State loading={loading} error={error} retry={reload} empty={!data.length && "Nobody found."}>
        <Table head={["Name", "Email", "Status", "Actions"]}
          rows={data.map((u) => ({ key: u._id, cells: [
            <span key="n" className="font-semibold">{u.name}</span>, u.email,
            <Badge key="s" value={u.active === false ? "inactive" : "active"} />,
            <div key="a" className="flex flex-wrap items-center gap-2">
              <button className={ghost} onClick={() => setViewing(u)}><Eye size={14} />View</button>
              <button className={ghost} onClick={() => setConfirm({ message: `${u.active === false ? "Activate" : "Deactivate"} ${u.name}?`,
                run: () => update(u, { active: u.active === false }, "Account updated") })}>
                {u.active === false ? <><UserCheck size={14} />Activate</> : <><UserX size={14} />Deactivate</>}
              </button>
              <select aria-label={`Change role of ${u.name}`} value="" className={`${field} !w-auto !py-1.5`}
                onChange={(e) => {
                  const role = e.target.value;
                  setConfirm({ message: `Make ${u.name} a ${role}?`, run: () => update(u, { role }, "Role changed") });
                }}>
                <option value="" disabled>Change role</option>
                {["customer", "manager", "admin"].filter((r) => r !== kind).map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>,
          ] }))} />
      </State>
      {viewing && <Details user={viewing} kind={kind} onClose={() => setViewing(undefined)} />}
      {confirm && <Confirm message={confirm.message} onYes={confirm.run} onClose={() => setConfirm(undefined)} />}
    </Panel>
  );
}

function Details({ user, kind, onClose }: { user: AccountUser; kind: string; onClose: () => void }) {
  const bookings = useApi<Booking[]>("/bookings");
  const packages = useApi<CateringPackage[]>("/manage/packages");
  const key = kind === "manager" ? "managerEmail" : "customerEmail";
  const mine = bookings.data?.filter((b) => b[key] === user.email) ?? [];
  return (
    <Modal title={user.name} onClose={onClose}>
      <p className="text-sm">{user.email}<br />{user.phone || "No phone"}<br />{user.address || "No address"}</p>
      {kind === "manager" && (
        <>
          <h3 className="mb-1 mt-4 font-bold">Packages</h3>
          <State loading={packages.loading} error={packages.error}>
            <ul className="text-sm">{packages.data?.filter((p) => p.managerEmail === user.email).map((p) => <li key={p._id}>{p.name}</li>)}</ul>
          </State>
        </>
      )}
      <h3 className="mb-1 mt-4 font-bold">Bookings</h3>
      <State loading={bookings.loading} error={bookings.error} empty={!mine.length && "No bookings."}>
        <ul className="space-y-1 text-sm">
          {mine.map((b) => <li key={b._id}><Link className="hover:text-primary" href={`/dashboard/admin/bookings/${b._id}`}>{b.packageName}, {b.eventDate}</Link></li>)}
        </ul>
      </State>
    </Modal>
  );
}