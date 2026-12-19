"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Users } from "lucide-react";

/**
 * Sample packages for the live price demo only (illustration figures).
 * Images live in /public/Images/hero/. Real prices always come from the database.
 */
const samplePackages = [
    {
        id: "wedding",
        label: "Wedding",
        name: "Royal Wedding Feast",
        image: "/Images/hero/wedding.svg",
        pricePerPerson: 850,
        minGuests: 100,
        menu: "Kacchi biryani, beef rezala, chicken roast, borhani, firni",
    },
    {
        id: "birthday",
        label: "Birthday",
        name: "Birthday Party Platter",
        image: "/Images/hero/birthday.svg",
        pricePerPerson: 450,
        minGuests: 30,
        menu: "Chicken fry, fried rice, beef curry, salad, mango juice",
    },
    {
        id: "corporate",
        label: "Corporate",
        name: "Office Lunch Box",
        image: "/Images/hero/corporate.svg",
        pricePerPerson: 380,
        minGuests: 20,
        menu: "Chicken biryani, egg curry, fresh salad, soft drink",
    },
] as const;

const MAX_GUESTS = 300;

const formatBDT = (value: number) => `${Math.round(value).toLocaleString("en-US")} BDT`;

/**
 * Count-up number. Plain requestAnimationFrame, so it works in every browser
 * and is not affected by Framer Motion's reduced-motion handling.
 */
function useCountUp(target: number, duration = 450) {
    const [value, setValue] = useState(target);
    const fromRef = useRef(target);

    useEffect(() => {
        const from = fromRef.current;
        if (from === target) return;

        let raf = 0;
        const start = performance.now();

        const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const next = from + (target - from) * eased;

            fromRef.current = next;
            setValue(next);

            if (progress < 1) raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(raf);
    }, [target, duration]);

    return value;
}

function PriceDemo() {
    const [activeId, setActiveId] = useState<string>(samplePackages[0].id);
    const [guests, setGuests] = useState<number>(samplePackages[0].minGuests);

    const pkg = samplePackages.find((p) => p.id === activeId) ?? samplePackages[0];
    const targetTotal = pkg.pricePerPerson * guests;
    const animatedTotal = useCountUp(targetTotal);

    const handleSelect = (id: string) => {
        const next = samplePackages.find((p) => p.id === id);
        if (!next) return;

        setActiveId(id);
        // Never go below the new package's minimum guest count
        setGuests((current) => Math.max(current, next.minGuests));
    };

    return (
        <div className="relative isolate">

            {/* Offset layer behind the card */}
            <div
                aria-hidden
                className="absolute inset-0 -z-10 translate-x-2.5 translate-y-2.5 rounded-3xl bg-primary-soft sm:translate-x-3.5 sm:translate-y-3.5"
            />

            <div className="rounded-3xl border border-border bg-card p-4 shadow-(--shadow-pop) sm:p-5">

                {/* Event type */}
                <div
                    role="tablist"
                    aria-label="Event type"
                    className="flex w-full rounded-xl bg-muted p-1"
                >
                    {samplePackages.map((item) => {
                        const isActive = item.id === activeId;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => handleSelect(item.id)}
                                className={`relative flex-1 cursor-pointer rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:text-sm ${isActive
                                    ? "text-brand-text"
                                    : "text-muted-foreground hover:text-foreground"
                                    }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="hero-tab-pill"
                                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                        className="absolute inset-0 rounded-lg bg-card shadow-sm"
                                    />
                                )}

                                <span className="relative">{item.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Package */}
                <div className="mt-4 flex items-center gap-4 sm:gap-5">

                    {/* Plate */}
                    <div className="relative size-28 shrink-0 sm:size-32 lg:size-[clamp(7.5rem,10vw,9.5rem)]">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={pkg.id}
                                initial={{ opacity: 0, rotate: -20, scale: 0.88 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={{ opacity: 0, rotate: 20, scale: 0.88 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={pkg.image}
                                    alt={`${pkg.label} catering plate`}
                                    fill
                                    sizes="152px"
                                    unoptimized
                                    priority
                                    className="rounded-full object-cover"
                                />
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                        <h3 className="text-base font-bold leading-snug text-foreground sm:text-lg">
                            {pkg.name}
                        </h3>

                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                            {pkg.menu}
                        </p>

                        <span className="mt-2.5 inline-flex items-center rounded-lg bg-primary-soft px-2.5 py-1 text-xs font-semibold text-brand-text">
                            {pkg.pricePerPerson} BDT per person
                        </span>
                    </div>
                </div>

                {/* Estimate */}
                <div className="mt-4 rounded-2xl border border-primary/15 bg-primary-soft/60 p-4">
                    <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0">
                            <p className="text-xs font-medium text-muted-foreground">
                                Estimated total
                            </p>

                            <p
                                aria-label={`Estimated total ${formatBDT(targetTotal)}`}
                                className="mt-1 whitespace-nowrap font-heading text-[clamp(1.5rem,2vw,2rem)] font-bold leading-none tabular-nums text-foreground"
                            >
                                {formatBDT(animatedTotal)}
                            </p>
                        </div>

                        <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-card px-3 py-1.5 text-sm font-bold tabular-nums text-foreground shadow-sm">
                            <Users size={15} className="text-brand-text" aria-hidden />
                            {guests} guests
                        </div>
                    </div>

                    <input
                        type="range"
                        aria-label="Number of guests"
                        min={pkg.minGuests}
                        max={MAX_GUESTS}
                        step={5}
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-4 h-1.5 w-full cursor-pointer accent-primary"
                    />

                    <div className="mt-1.5 flex justify-between text-[11px] font-medium tabular-nums text-muted-foreground">
                        <span>Min {pkg.minGuests}</span>
                        <span>{MAX_GUESTS}</span>
                    </div>
                </div>

                <p className="mt-3 font-medium text-center text-[11px] text-muted-foreground">
                    Sample pricing. Your final total is calculated when you book.
                </p>
            </div>
        </div>
    );
}

const HeroSection = () => {
    return (
        <MotionConfig reducedMotion="user">
            <section className="relative overflow-x-clip">

                {/* On desktop the hero fills the screen below the 4rem navbar (capped at 48rem) and centers its content */}
                <div className="mx-auto grid w-[92%] items-center gap-10 py-10 lg:min-h-[min(calc(100svh-4rem),48rem)] lg:w-[80%] lg:grid-cols-[1fr_0.95fr] lg:gap-12 xl:gap-16">

                    {/* Left content */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        <h1 className="max-w-2xl text-[2.5rem] font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[clamp(2.5rem,min(4vw,7vh),4rem)]">
                            Great food.
                            <br />
                            Memorable events.
                            <br />
                            <span className="text-brand-text">Pay after the event.</span>
                        </h1>

                        <p className="mt-5 max-w-md text-base leading-relaxed text-body sm:text-lg">
                            Trusted caterers, transparent prices and full menus up front. Book
                            without paying anything in advance.
                        </p>

                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <Link href="/packages" prefetch={false} className="btn btn-primary group">
                                Explore  services
                                <ArrowRight
                                    size={17}
                                    className="transition-transform duration-200 group-hover:translate-x-1"
                                />
                            </Link>

                            <Link href="/register" prefetch={false} className="btn btn-outline">
                                Become a partner
                            </Link>
                        </div>

                        <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5">
                            <li className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <ShieldCheck size={18} className="text-brand-text" aria-hidden />
                                Verified caterers
                            </li>

                            <li className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <CheckCircle2 size={18} className="text-brand-text" aria-hidden />
                                No advance payment
                            </li>
                        </ul>
                    </motion.div>

                    {/* Right pricing demo */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
                        className="w-full max-w-xl pb-3 pr-3 lg:max-w-none"
                    >
                        <PriceDemo />
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
};

export default HeroSection;