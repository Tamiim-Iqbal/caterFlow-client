"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function uploadImage(formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Please sign in again." };

  const file = formData.get("image");
  if (!(file instanceof File) || !file.type.startsWith("image/") || file.size > 900 * 1024)
    return { error: "Choose an image under 900KB." };

  const body = new FormData();
  body.set("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, {
    method: "POST",
    body,
  });
  const result = await res.json().catch(() => null);
  return result?.success
    ? { url: result.data.url as string }
    : { error: "Image upload failed." };
}