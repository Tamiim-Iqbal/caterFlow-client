"use client";

import { useState, type FormEvent } from "react";
import ImageInput from "../ui/ImageInput";
import { Panel, State, btn, field } from "../ui/kit";
import { act, useApi } from "../ui/useApi";

type Business = { businessName: string; description: string; phone: string; address: string; image: string };
const empty: Business = { businessName: "", description: "", phone: "", address: "", image: "" };

export default function BusinessProfile() {
  const { data, loading, error, reload } = useApi<Business | null>("/manage/business");
  return (
    <Panel title="Business information">
      <State loading={loading && data === undefined} error={error} retry={reload}>
        <Form initial={data ?? empty} />
      </State>
    </Panel>
  );
}

function Form({ initial }: { initial: Business }) {
  const [form, setForm] = useState(initial);
  const set = (key: keyof Business) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const save = (e: FormEvent) => {
    e.preventDefault();
    act("/manage/business", "PUT", form, "Business profile saved");
  };
  return (
    <form onSubmit={save} className="space-y-3">
      <input required aria-label="Business name" placeholder="Business name" value={form.businessName} onChange={set("businessName")} className={field} />
      <textarea required rows={3} aria-label="Description" placeholder="About your business" value={form.description} onChange={set("description")} className={field} />
      <input required type="tel" aria-label="Contact number" placeholder="Contact number" value={form.phone} onChange={set("phone")} className={field} />
      <input required aria-label="Address" placeholder="Address" value={form.address} onChange={set("address")} className={field} />
      <ImageInput value={form.image} text="Upload business image" onChange={(image) => setForm((f) => ({ ...f, image }))} />
      <button className={btn}>Save business profile</button>
    </form>
  );
}