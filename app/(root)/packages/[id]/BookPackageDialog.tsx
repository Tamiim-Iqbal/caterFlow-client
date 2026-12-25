"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import { Check, Send, X } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";
import { createBooking } from "@/lib/api/packages/packages";
import type { CateringPackage } from "@/types/package";

interface Props {
    pkg: CateringPackage;
    name: string;
    email: string;
    onClose: () => void;
}

const field =
    "mt-1 w-full cursor-pointer rounded-xl border border-border bg-[#f3f8f4] px-4 py-2.5 text-sm outline-none transition hover:border-pine/50 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/25 focus-visible:outline-none dark:bg-background dark:hover:border-foreground/40 dark:focus:border-foreground/60 dark:focus:ring-foreground/20";

const cancelButton =
    "flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border px-5 text-sm font-semibold transition hover:border-red-500 hover:bg-red-500/10 hover:text-red-500";

export default function BookPackageDialog({ pkg, name, email, onClose }: Props) {
    // phone ar address profile theke ashe
    const { user } = useAuth();
    const phone = user?.phone ?? "";
    const ref = useRef<HTMLDialogElement>(null);
    const [guests, setGuests] = useState(String(pkg.minGuests));
    const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
    const [error, setError] = useState("");
    const [sent, setSent] = useState<Record<string, string>>({});
    // Bangladesh er ajker date, same day booking allowed
    const [today] = useState(() =>
        new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" })
    );

    useEffect(() => {
        ref.current?.showModal();
    }, []);

    const close = () => ref.current?.close();

    const submit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        setStatus("sending");
        setError("");
        try {
            await createBooking({ ...values, packageId: pkg._id, customerName: name, customerEmail: email });
            setSent(values);
            setStatus("done");
            toast.success("Booking request sent successfully!");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Booking failed");
            setStatus("idle");
        }
    };

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            // a click on the backdrop targets the dialog element itself
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) close();
            }}
            aria-labelledby="book-title"
            className="m-auto max-h-[90vh] w-[min(92vw,32rem)] rounded-3xl border border-border bg-card p-0 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        >
            <div className="relative p-6">
                <button type="button" onClick={close} aria-label="Close"
                    className="absolute right-4 top-4 flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition hover:bg-red-500/10 hover:text-red-500">
                    <X size={20} aria-hidden />
                </button>

                {status === "done" ? (
                    <div role="status" className="pt-6 text-center">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 220, damping: 14 }}
                            className="mx-auto flex size-20 items-center justify-center rounded-full bg-emerald-500/15">
                            <span className="flex size-14 items-center justify-center rounded-full bg-emerald-600 text-white">
                                <Check size={32} strokeWidth={3} aria-hidden />
                            </span>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                            <h2 id="book-title" className="mt-4 text-2xl font-extrabold">Request sent successfully!</h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                {pkg.businessName} will review your request. No payment is needed now.
                            </p>

                            <dl className="mt-5 space-y-2 rounded-2xl border border-border bg-[#f3f8f4] p-4 text-left text-sm dark:bg-background">
                                {[
                                    ["Package", pkg.name],
                                    ["Event date", sent.eventDate],
                                    ["Guests", sent.guests],
                                    ["Venue", sent.venue],
                                    ["Total", `৳${(Number(sent.guests) * pkg.pricePerPerson).toLocaleString("en-US")}`],
                                    ["Status", "Pending"],
                                ].map(([key, value]) => (
                                    <div key={key} className="flex justify-between gap-4">
                                        <dt className="text-muted-foreground">{key}</dt>
                                        <dd className="break-words text-right font-semibold">{value}</dd>
                                    </div>
                                ))}
                            </dl>

                            <div className="mt-5 flex gap-3">
                                <button type="button" onClick={close} className={cancelButton}>Close</button>
                                <Link href="/dashboard/customer/bookings"
                                    className="flex h-11 flex-1 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover">
                                    View my bookings
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                ) : (
                    <>
                        <h2 id="book-title" className="pr-10 text-xl font-bold">Book {pkg.name}</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Send your booking details directly to {pkg.businessName}.
                        </p>
                    <form onSubmit={submit} className="mt-5 space-y-3 text-sm">
                        <label className="block">Phone
                            <input value={phone} readOnly placeholder="No phone number in your profile"
                                className={`${field} !cursor-not-allowed opacity-70`} />
                        </label>
                        {!phone && (
                            <p className="text-red-500">
                                Add a phone number in <Link href="/dashboard/customer/profile" className="font-semibold underline">your profile</Link> to book.
                            </p>
                        )}
                        <label className="block">Event date <span className="text-red-500">*</span>
                            <input name="eventDate" type="date" min={today} required className={field} />
                        </label>
                        <label className="block">Guests <span className="text-red-500">*</span>
                            <input name="guests" type="number" min={pkg.minGuests} required value={guests}
                                onChange={(e) => setGuests(e.target.value)} className={field} />
                        </label>
                        <label className="block">Venue address <span className="text-red-500">*</span>
                            <input name="venue" required defaultValue={user?.address ?? ""} pattern=".*\S.*"
                                title="Enter the venue address" className={field} />
                        </label>
                        <label className="block">Note (optional)
                            <textarea name="note" rows={3} className={field} />
                        </label>
                        <p className="text-lg font-bold">
                            Estimated total: ৳{(Number(guests) * pkg.pricePerPerson).toLocaleString("en-US")}
                        </p>
                        {error && <p role="alert" className="text-red-500">{error}</p>}

                        <div className="flex gap-3 pt-1">
                            <button type="button" onClick={close} className={cancelButton}>
                                <X size={16} aria-hidden />
                                Cancel
                            </button>
                            <button type="submit" disabled={status === "sending" || !phone}
                                className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60">
                                <Send size={16} aria-hidden />
                                {status === "sending" ? "Sending..." : "Send booking request"}
                            </button>
                        </div>
                    </form>
                    </>
                )}
            </div>
        </dialog>
    );
}