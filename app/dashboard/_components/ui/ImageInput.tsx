"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { uploadImage } from "@/lib/action/profile/uploadImage";
import { ghost } from "./kit";

export default function ImageInput({ value, onChange, text = "Upload image" }: {
  value: string; onChange: (url: string) => void; text?: string;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {value && <img src={value} alt="" className="size-14 rounded-xl object-cover" />}
      <label className={`${ghost} focus-within:ring-2`}>
        {busy ? "Uploading..." : text}
        <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" disabled={busy}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            if (file.size > 900 * 1024) return void toast.error("Choose an image under 900KB.");
            const data = new FormData();
            data.set("image", file);
            setBusy(true);
            const result = await uploadImage(data).catch(() => ({ url: undefined, error: "Upload failed." }));
            setBusy(false);
            if (result.url) onChange(result.url);
            else toast.error(result.error ?? "Upload failed.");
          }} />
      </label>
    </div>
  );
}