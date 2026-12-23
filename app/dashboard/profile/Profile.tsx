"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { LoaderCircle, Save, Upload } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "@/app/context/AuthContext";
import { uploadImage } from "@/lib/action/profile/uploadImage";
import { authClient } from "@/lib/auth-client";
import UserAvatar from "../_components/shared/UserAvatar";

const field =
    "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition hover:border-pine/50 focus:border-pine focus:ring-2 focus:ring-pine/25 disabled:cursor-not-allowed disabled:opacity-70 dark:focus:border-foreground/60 dark:focus:ring-foreground/20";

export default function Profile() {
    const { user } = useAuth();
    // the dashboard layout already handles loading and signed-out states
    return user ? <ProfileForm key={user.id} user={user} /> : null;
}

function ProfileForm({ user }: { user: NonNullable<ReturnType<typeof useAuth>["user"]> }) {
    const [name, setName] = useState(user.name);
    const [phone, setPhone] = useState(user.phone ?? "");
    const [address, setAddress] = useState(user.address ?? "");
    const [image, setImage] = useState(user.image ?? "");
    const [busy, setBusy] = useState<"" | "upload" | "save">("");

    const upload = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;
        if (file.size > 900 * 1024) {
            toast.error("Choose an image under 900KB.");
            return;
        }

        setBusy("upload");
        const data = new FormData();
        data.set("image", file);
        try {
            const result = await uploadImage(data);
            if (result.url) {
                setImage(result.url);
                toast.success("Photo uploaded. Save to keep it.");
            } else {
                toast.error(result.error ?? "Upload failed.");
            }
        } catch {
            toast.error("Upload failed.");
        } finally {
            setBusy("");
        }
    };

    const save = async (e: FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            toast.error("Name is required.");
            return;
        }

        setBusy("save");
        try {
            const { error } = await authClient.updateUser({
                name: name.trim(),
                phone: phone.trim(),
                address: address.trim(),
                image: image || null,
            });
            if (error) {
                toast.error(error.message ?? "Update failed.");
            } else {
                toast.success("Profile updated.");
            }
        } catch {
            toast.error("Update failed.");
        } finally {
            setBusy("");
        }
    };

    return (
        <form onSubmit={save}
            className="mx-auto w-full max-w-5xl rounded-3xl border border-border bg-[#f3f8f4] px-5 pb-4 pt-5 dark:bg-card sm:px-8 sm:pt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold">Account profile</h2>
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold uppercase text-primary">
                    {user.userRole ?? "customer"}
                </span>
            </div>

            <div className="mt-6 flex items-center gap-5">
                <UserAvatar name={name} image={image} size={88} />
                <div>
                    <h3 className="text-base font-semibold">Profile photo</h3>
                    <p className="mb-2 mt-0.5 text-xs text-muted-foreground">PNG, JPG or WebP, under 900KB.</p>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border px-4 py-2 text-xs font-semibold hover:border-primary">
                        <Upload size={14} />
                        {busy === "upload" ? "Uploading..." : "Upload photo"}
                        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={upload}
                            disabled={!!busy} className="sr-only" />
                    </label>
                </div>
            </div>

            <div className="mt-6 grid gap-4 text-sm font-medium sm:grid-cols-2">
                <label>Full name
                    <input value={name} required onChange={(e) => setName(e.target.value)} className={field} />
                </label>
                <label>Email
                    <input value={user.email} disabled className={field} />
                </label>
                <label className="sm:col-span-2">Phone
                    <input type="tel" value={phone} placeholder="01XXXXXXXXX" pattern="(\+?88)?01[3-9][0-9]{8}"
                        title="Enter a valid Bangladeshi mobile number"
                        onChange={(e) => setPhone(e.target.value)} className={field} />
                </label>
                <label className="sm:col-span-2">Address
                    <textarea rows={2} value={address} onChange={(e) => setAddress(e.target.value)} className={field} />
                </label>
            </div>

            <div className="mt-4 flex justify-end border-t border-border pt-3">
                <button type="submit" disabled={!!busy}
                    className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60">
                    {busy === "save" ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}
                    {busy === "save" ? "Saving..." : "Save changes"}
                </button>
            </div>
        </form>
    );
}