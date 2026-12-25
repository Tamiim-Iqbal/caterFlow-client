"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { Category } from "@/types/category";
import type { CateringPackage } from "@/types/package";
import ImageInput from "../ui/ImageInput";
import { Modal, btn, field, ghost, label } from "../ui/kit";
import { act, useApi } from "../ui/useApi";

type Item = CateringPackage["menuItems"][number] & { image?: string; key: string };
const blank = (): Item => ({ key: crypto.randomUUID(), name: "", description: "", foodCategory: "main_course", image: "" });

export default function PackageForm({ pkg, onClose, onSaved }: { pkg?: CateringPackage; onClose: () => void; onSaved: () => void }) {
  const { data: categories = [] } = useApi<Category[]>("/categories");
  const [form, setForm] = useState({
    name: pkg?.name ?? "", shortDescription: pkg?.shortDescription ?? "", description: pkg?.description ?? "",
    category: pkg?.category ?? "", image: pkg?.image ?? "", additionalInfo: pkg?.additionalInfo ?? "",
    pricePerPerson: String(pkg?.pricePerPerson ?? ""), minGuests: String(pkg?.minGuests ?? ""),
  });
  const [items, setItems] = useState<Item[]>(() => pkg?.menuItems.map((m) => ({ ...m, key: crypto.randomUUID() })) ?? [blank()]);
  const [busy, setBusy] = useState(false);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const edit = (key: string, patch: Partial<Item>) => setItems((list) => list.map((m) => (m.key === key ? { ...m, ...patch } : m)));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const ok = await act(pkg ? `/manage/packages/${pkg._id}` : "/manage/packages", pkg ? "PUT" : "POST",
      { ...form, menuItems: items }, pkg ? "Package updated" : "Package created", onSaved);
    setBusy(false);
    if (ok) onClose();
  };

  const names = [...new Set([...categories.map((c) => c.name), form.category].filter(Boolean))];

  return (
    <Modal title={pkg ? "Edit package" : "New package"} onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <input required aria-label="Package name" placeholder="Package name" value={form.name} onChange={set("name")} className={field} />
        <input required maxLength={200} aria-label="Short description" placeholder="Short description" value={form.shortDescription} onChange={set("shortDescription")} className={field} />
        <textarea required rows={3} aria-label="Description" placeholder="Full description" value={form.description} onChange={set("description")} className={field} />
        <div className="grid gap-3 sm:grid-cols-3">
          <select required aria-label="Category" value={form.category} onChange={set("category")} className={field}>
            <option value="">Category</option>
            {names.map((n) => <option key={n}>{n}</option>)}
          </select>
          <input required type="number" min={1} step={1} aria-label="Price per person" placeholder="Price per person" value={form.pricePerPerson} onChange={set("pricePerPerson")} className={field} />
          <input required type="number" min={1} step={1} aria-label="Minimum guests" placeholder="Minimum guests" value={form.minGuests} onChange={set("minGuests")} className={field} />
        </div>
        <ImageInput value={form.image} text="Upload package image" onChange={(image) => setForm((f) => ({ ...f, image }))} />
        <textarea rows={2} aria-label="Additional information" placeholder="Additional information" value={form.additionalInfo} onChange={set("additionalInfo")} className={field} />

        <h3 className="pt-2 font-bold">Menu items</h3>
        {items.map((m) => (
          <fieldset key={m.key} className="space-y-2 rounded-2xl border border-border p-3">
            <div className="grid gap-2 sm:grid-cols-2">
              <input required aria-label="Item name" placeholder="Item name" value={m.name} onChange={(e) => edit(m.key, { name: e.target.value })} className={field} />
              <select aria-label="Food category" value={m.foodCategory} onChange={(e) => edit(m.key, { foodCategory: e.target.value as Item["foodCategory"] })} className={field}>
                {["appetizer", "main_course", "side_dish", "dessert", "beverage"].map((c) => <option key={c} value={c}>{label(c)}</option>)}
              </select>
            </div>
            <input required aria-label="Item description" placeholder="Short description" value={m.description} onChange={(e) => edit(m.key, { description: e.target.value })} className={field} />
            <div className="flex items-center justify-between">
              <ImageInput value={m.image ?? ""} text="Item image (optional)" onChange={(image) => edit(m.key, { image })} />
              <button type="button" aria-label="Remove item" disabled={items.length === 1} className={ghost}
                onClick={() => setItems((list) => list.filter((x) => x.key !== m.key))}><Trash2 size={14} /></button>
            </div>
          </fieldset>
        ))}
        <button type="button" className={ghost} onClick={() => setItems((list) => [...list, blank()])}><Plus size={14} />Add menu item</button>
        <button disabled={busy || !form.image} className={`${btn} w-full`}>
          {busy ? "Saving..." : !form.image ? "Upload a package image to save" : "Save package"}
        </button>
      </form>
    </Modal>
  );
}