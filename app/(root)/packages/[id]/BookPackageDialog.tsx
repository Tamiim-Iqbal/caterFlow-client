"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send, X } from "lucide-react";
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
    const ref = useRef<HTMLDialogElement>(null);
    const [guests, setGuests] = useState(String(pkg.minGuests));
    const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
    const [error, setError] = useState("");
    const [tomorrow] = useState(() =>
        new Date(Date.now() + 86400000).toLocaleDateString("en-CA")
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
            setStatus("done");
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

                <h2 id="book-title" className="pr-10 text-xl font-bold">Book {pkg.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Send your booking details directly to {pkg.businessName}.
                </p>

                {status === "done" ? (
                    <>
                        <p className="mt-5">Booking request sent. It is now pending.</p>
                        <div className="mt-5 flex justify-end">
                            <button type="button" onClick={close} className={cancelButton}>
                                <X size={16} aria-hidden />
                                Close
                            </button>
                        </div>
                    </>
                ) : (
                    <form onSubmit={submit} className="mt-5 space-y-3 text-sm">
                        <label className="block">Phone <span className="text-red-500">*</span>
                            <input name="phone" type="tel" required placeholder="01XXXXXXXXX"
                                pattern="(\+?88)?01[3-9][0-9]{8}"
                                title="Enter a valid Bangladeshi mobile number, e.g. 01712345678"
                                className={field} />
                        </label>
                        <label className="block">Event date <span className="text-red-500">*</span>
                            <input name="eventDate" type="date" min={tomorrow} required className={field} />
                        </label>
                        <label className="block">Guests <span className="text-red-500">*</span>
                            <input name="guests" type="number" min={pkg.minGuests} required value={guests}
                                onChange={(e) => setGuests(e.target.value)} className={field} />
                        </label>
                        <label className="block">Venue address <span className="text-red-500">*</span>
                            <input name="venue" required pattern=".*\S.*"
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
                            <button type="submit" disabled={status === "sending"}
                                className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60">
                                <Send size={16} aria-hidden />
                                {status === "sending" ? "Sending..." : "Send booking request"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </dialog>
    );
}