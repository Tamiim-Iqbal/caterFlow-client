"use client";

import { useState, type FormEvent } from "react";
import { LoaderCircle, Save, Store } from "lucide-react";
import ImageInput from "../ui/ImageInput";
import { State } from "../ui/kit";
import { act, useApi } from "../ui/useApi";

type Business = { businessName: string; description: string; phone: string; address: string; image: string };
const empty: Business = { businessName: "", description: "", phone: "", address: "", image: "" };
const field =
  "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition hover:border-pine/50";

export default function BusinessProfile() {
  const { data, loading, error, reload } = useApi<Business | null>("/manage/business");
  return (
    <State loading={loading && data === undefined} error={error} retry={reload}>
      <Form initial={data ?? empty} />
    </State>
  );
}

function Form({ initial }: { initial: Business }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const set = (key: keyof Business) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const save = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    await act("/manage/business", "PUT", form, "Business profile saved");
    setBusy(false);
  };

  return (
    <form onSubmit={save}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-border bg-[#f3f8f4] px-5 pb-4 pt-5 dark:bg-card sm:px-8 sm:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Business information</h2>
        <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold uppercase text-primary">Business</span>
      </div>

      <div className="mt-6 flex items-center gap-5">
        {!form.image && (
          <span className="flex size-[88px] shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Store size={32} />
          </span>
        )}
        <div>
          <h3 className="text-base font-semibold">Business photo</h3>
          <p className="mb-2 mt-0.5 text-xs text-muted-foreground">PNG, JPG or WebP, under 900KB.</p>
          <ImageInput value={form.image} text="Upload photo" onChange={(image) => setForm((f) => ({ ...f, image }))} />
        </div>
      </div>

      <div className="mt-6 grid gap-4 text-sm font-medium sm:grid-cols-2">
        <label>Business name
          <input required value={form.businessName} onChange={set("businessName")} className={field} />
        </label>
        <label>Contact number
          <input required type="tel" value={form.phone} onChange={set("phone")} className={field} />
        </label>
        <label className="sm:col-span-2">Address
          <input required value={form.address} onChange={set("address")} className={field} />
        </label>
        <label className="sm:col-span-2">Description
          <textarea required rows={3} value={form.description} onChange={set("description")} className={field} />
        </label>
      </div>

      <div className="mt-4 flex justify-end border-t border-border pt-3">
        <button disabled={busy}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60">
          {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
          {busy ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}