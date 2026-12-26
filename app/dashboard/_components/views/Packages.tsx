"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, Pencil, Plus, Trash2, UtensilsCrossed } from "lucide-react";
import type { Category } from "@/types/category";
import type { CateringPackage } from "@/types/package";
import type { DashboardRole } from "../shared/dashboard-config";
import { Badge, Confirm, Modal, Panel, State, Table, btn, field, ghost, taka } from "../ui/kit";
import { act, useApi } from "../ui/useApi";
import PackageForm from "./PackageForm";

const courses = [
  ["appetizer", "Appetizer", "bg-amber-500/15 text-amber-800 dark:text-amber-300"],
  ["main_course", "Main course", "bg-orange-500/15 text-orange-800 dark:text-orange-300"],
  ["side_dish", "Side dish", "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"],
  ["dessert", "Dessert", "bg-rose-500/15 text-rose-800 dark:text-rose-300"],
  ["beverage", "Beverage", "bg-sky-500/15 text-sky-800 dark:text-sky-300"],
];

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
              <button className={ghost} onClick={() => setViewing(p)}><UtensilsCrossed size={14} />Menu</button>
              <button className={ghost} onClick={() => setEditing(p)}><Pencil size={14} />Edit</button>
              {role === "admin" && (
                <button className={ghost} onClick={() => act(`/manage/packages/${p._id}/visibility`, "PATCH",
                  { visible: p.approvalStatus !== "approved" }, "Visibility updated", reload)}>
                  {p.approvalStatus === "approved" ? <><EyeOff size={14} />Hide</> : <><Eye size={14} />Publish</>}
                </button>
              )}
              <button className={ghost} onClick={() => setRemoving(p)}><Trash2 size={14} />Delete</button>
            </div>,
          ] }))} />
      </State>
      {editing && <PackageForm pkg={editing === "new" ? undefined : editing} onClose={() => setEditing(undefined)} onSaved={reload} />}
      {viewing && (
        <Modal title={viewing.name} onClose={() => setViewing(undefined)}>
          <div className="relative overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={viewing.image} alt="" className="h-44 w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-4 text-white">
              <div>
                <p className="text-xs font-bold text-saffron">{viewing.category}</p>
                <p className="text-2xl font-extrabold">{taka(viewing.pricePerPerson)} <span className="text-sm font-medium">per person</span></p>
              </div>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                Min {viewing.minGuests} guests, {viewing.menuItems.length} items
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{viewing.description}</p>
          <div className="mt-4 gap-3 sm:columns-2">
            {courses.map(([type, title, tone], i) => {
              const list = viewing.menuItems.filter((m) => m.foodCategory === type);
              if (!list.length) return null;
              return (
                <motion.section key={type} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                  className="mb-3 break-inside-avoid rounded-2xl border border-border bg-background p-4">
                  <h3 className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${tone}`}>{title}</h3>
                  <ul className="mt-2 divide-y divide-border">
                    {list.map((m) => (
                      <li key={m.name} className="py-2 last:pb-0">
                        <p className="text-sm font-bold">{m.name}</p>
                        <p className="text-xs leading-5 text-muted-foreground">{m.description}</p>
                      </li>
                    ))}
                  </ul>
                </motion.section>
              );
            })}
          </div>
        </Modal>
      )}
      {removing && (
        <Confirm message={`Delete "${removing.name}"? Past bookings keep their records.`} onClose={() => setRemoving(undefined)}
          onYes={() => act(`/manage/packages/${removing._id}`, "DELETE", undefined, "Package deleted", reload)} />
      )}
    </Panel>
  );
}