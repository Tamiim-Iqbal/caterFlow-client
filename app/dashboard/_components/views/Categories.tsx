"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { Category } from "@/types/category";
import ImageInput from "../ui/ImageInput";
import { Confirm, Modal, Panel, State, Table, btn, field, ghost } from "../ui/kit";
import { act, useApi } from "../ui/useApi";

export default function Categories() {
  const { data = [], loading, error, reload } = useApi<Category[]>("/categories");
  const [editing, setEditing] = useState<Partial<Category>>();
  const [removing, setRemoving] = useState<Category>();

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const id = editing._id;
    if (await act(id ? `/admin/categories/${id}` : "/admin/categories", id ? "PUT" : "POST", editing, "Category saved", reload))
      setEditing(undefined);
  };

  return (
    <Panel title="Catering categories" action={<button className={btn} onClick={() => setEditing({ name: "", description: "", image: "" })}><Plus size={16} />Add category</button>}>
      <State loading={loading} error={error} retry={reload} empty={!data.length && "No categories yet."}>
        <Table head={["Name", "Description", "Actions"]}
          rows={data.map((c) => ({ key: c._id, cells: [
            <span key="n" className="font-semibold">{c.name}</span>, c.description,
            <div key="a" className="flex gap-2">
              <button className={ghost} onClick={() => setEditing(c)}><Pencil size={14} />Edit</button>
              <button className={ghost} onClick={() => setRemoving(c)}><Trash2 size={14} />Delete</button>
            </div>,
          ] }))} />
      </State>
      {editing && (
        <Modal title={editing._id ? "Edit category" : "New category"} onClose={() => setEditing(undefined)}>
          <form onSubmit={save} className="space-y-3">
            <input required aria-label="Name" placeholder="Name" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className={field} />
            <textarea required aria-label="Description" placeholder="Description" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className={field} />
            <ImageInput value={editing.image ?? ""} onChange={(image) => setEditing((c) => ({ ...c, image }))} />
            <button disabled={!editing.image} className={`${btn} w-full`}>{editing.image ? "Save category" : "Upload an image to save"}</button>
          </form>
        </Modal>
      )}
      {removing && (
        <Confirm message={`Delete "${removing.name}"?`} onClose={() => setRemoving(undefined)}
          onYes={() => act(`/admin/categories/${removing._id}`, "DELETE", undefined, "Category deleted", reload)} />
      )}
    </Panel>
  );
}