"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Category } from "@/types/category";
import type { CateringPackage } from "@/types/package";
import type { DashboardRole } from "../shared/dashboard-config";
import { Badge, Confirm, Modal, Panel, State, Table, btn, field, ghost, label, taka } from "../ui/kit";
import { act, useApi } from "../ui/useApi";
import PackageForm from "./PackageForm";

export default function Packages({ role }: { role: DashboardRole }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const { data: categories = [] } = useApi<Category[]>("/categories");
  const { data = [], loading, error, reload } = useApi<CateringPackage[]>(`/manage/packages?${new URLSearchParams({ search, category })}`);
  const [editing, setEditing] = useState<CateringPackage | "new">();
  const [viewing, setViewing] = useState<CateringPackage>();
  const [removing, setRemoving] = useState<CateringPackage>();

  return (
    <Panel title="Catering packages" action={role === "manager" && <button className={btn} onClick={() => setEditing("new")}><Plus size={16} />Add package</button>}>
      <input aria-label="Search packages" placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} className={`${field} mb-4 sm:!w-72`} />
      <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} className={`${field} mb-4 sm:ml-3 sm:!w-56`}>
        <option value="">All categories</option>
        {categories.map((c) => <option key={c._id}>{c.name}</option>)}
      </select>
      <State loading={loading} error={error} retry={reload} empty={!data.length && "No packages found."}>
        <Table head={["Package", "Category", "Price per person", "Min guests", "Visibility", "Actions"]}
          rows={data.map((p) => ({ key: p._id, cells: [
            <div key="n"><p className="font-semibold">{p.name}</p><p className="text-xs text-muted-foreground">{p.businessName}</p></div>,
            p.category, taka(p.pricePerPerson), p.minGuests, <Badge key="s" value={p.approvalStatus} />,
            <div key="a" className="flex flex-wrap gap-2">
              <button className={ghost} onClick={() => setViewing(p)}>Menu</button>
              <button className={ghost} onClick={() => setEditing(p)}>Edit</button>
              {role === "admin" && (
                <button className={ghost} onClick={() => act(`/manage/packages/${p._id}/visibility`, "PATCH",
                  { visible: p.approvalStatus !== "approved" }, "Visibility updated", reload)}>
                  {p.approvalStatus === "approved" ? "Hide" : "Publish"}
                </button>
              )}
              <button className={ghost} onClick={() => setRemoving(p)}>Delete</button>
            </div>,
          ] }))} />
      </State>
      {editing && <PackageForm pkg={editing === "new" ? undefined : editing} onClose={() => setEditing(undefined)} onSaved={reload} />}
      {viewing && (
        <Modal title={viewing.name} onClose={() => setViewing(undefined)}>
          <p className="mb-4 text-sm">{viewing.description}</p>
          <ul className="space-y-3 text-sm">
            {viewing.menuItems.map((m) => (
              <li key={m.name}><strong>{m.name}</strong> <span className="text-primary">{label(m.foodCategory)}</span>
                <p className="text-muted-foreground">{m.description}</p></li>
            ))}
          </ul>
        </Modal>
      )}
      {removing && (
        <Confirm message={`Delete "${removing.name}"? Past bookings keep their records.`} onClose={() => setRemoving(undefined)}
          onYes={() => act(`/manage/packages/${removing._id}`, "DELETE", undefined, "Package deleted", reload)} />
      )}
    </Panel>
  );
}