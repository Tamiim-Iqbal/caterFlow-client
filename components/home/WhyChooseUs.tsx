"use client"

import { useRef } from "react"
import { ArrowRight, BadgeCheck, CreditCard, HandCoins, Layers, LayoutDashboard, ShieldCheck } from "lucide-react"

/** Card with a cursor-following glow */
function Tile({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - r.left}px`)
    el.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`spotlight tile-border flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_14px_34px_-16px_rgb(0_0_0/0.3)] transition-transform duration-300 hover:-translate-y-1 dark:ring-1 dark:ring-white/10 ${className}`}
    >
      {children}
    </div>
  )
}

const chip = "flex size-11 items-center justify-center rounded-2xl shadow-sm ring-1 ring-current/15"

const partners = ["RK", "SM", "AH", "NP", "TI"]
const events = ["Weddings", "Corporate", "Birthdays", "Outdoor", "Family"]
const stages = ["Confirmed", "Preparation", "In Progress", "Completed"]

export default function WhyChooseUs() {
  return (
    <section className="px-2 pb-2 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-pine/10 bg-[#e8f0e3] py-20 sm:py-28 dark:border-white/10 dark:bg-pine">
        <div className="absolute -left-24 top-10 -z-10 size-80 rounded-full bg-emerald-400/20 blur-[110px] dark:bg-emerald-400/10" />
        <div className="absolute -right-24 bottom-0 -z-10 size-80 rounded-full bg-amber-300/30 blur-[110px] dark:bg-amber-300/10" />

        <div className="section-container">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-xl text-4xl font-extrabold text-stone-900 sm:text-6xl dark:text-white">
              Why choose CaterFlow?
            </h2>
            <p className="max-w-sm text-lg text-stone-700 dark:text-white/70">
              Planning an event has enough moving parts. The catering should not be one of them.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[13rem] lg:grid-cols-4">
            {/* 1. Verified partners (tall) */}
            <Tile className="relative bg-linear-to-br from-emerald-600 to-emerald-900 text-white sm:col-span-2 lg:row-span-2 dark:from-emerald-600 dark:to-emerald-800">
              <div className="absolute -right-12 -top-12 -z-10 size-64 rounded-full bg-emerald-300/40 blur-3xl dark:bg-emerald-400/25" />
              <span className={`${chip} bg-white/20 text-white dark:bg-emerald-400/20 dark:text-emerald-300`}>
                <BadgeCheck size={22} aria-hidden />
              </span>
              <div>
                <h3 className="max-w-xs text-3xl font-extrabold leading-tight sm:text-4xl">Verified catering partners</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-white/85 dark:text-white/70">
                  Every caterer is approved by our admin team before they can list a single package or accept a booking.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {partners.map((p) => (
                    <span key={p} className="flex size-10 items-center justify-center rounded-full border-2 border-emerald-800 bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-200 text-xs font-bold text-emerald-950">
                      {p}
                    </span>
                  ))}
                </div>
                <span className="text-sm font-semibold text-emerald-50 dark:text-emerald-300">50+ approved</span>
              </div>
            </Tile>

            {/* 2. Transparent pricing */}
            <Tile className="gap-5 bg-white text-stone-900 sm:col-span-2 dark:bg-zinc-800 dark:text-white">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="max-w-xs">
                  <span className={`${chip} bg-primary-soft text-brand-text`}>
                    <CreditCard size={22} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-xl font-bold">Transparent pricing</h3>
                  <p className="mt-1.5 text-sm leading-6 text-stone-600 dark:text-white/70">
                    A fixed price per person. Your total is calculated on our server.
                  </p>
                </div>
                <div className="rounded-2xl bg-stone-100 px-5 py-4 font-heading dark:bg-black/30">
                  <p className="text-sm text-stone-500 dark:text-white/60">৳500 × 100 guests</p>
                  <p className="mt-1 text-3xl font-extrabold text-primary">= ৳50,000</p>
                </div>
              </div>
            </Tile>

            {/* 3. Pay after service */}
            <Tile className="bg-amber-100 text-amber-950 dark:bg-amber-800 dark:text-amber-50">
              <span className={`${chip} bg-amber-600 text-white`}>
                <HandCoins size={22} aria-hidden />
              </span>
              <div>
                <p className="font-heading text-4xl font-extrabold text-amber-700 dark:text-amber-200">৳0</p>
                <h3 className="mt-1 text-base font-bold">due at booking</h3>
                <p className="text-xs text-amber-900/80 dark:text-amber-100/70">Pay after your event is done.</p>
              </div>
            </Tile>

            {/* 4. Secure payments */}
            <Tile className="bg-sky-700 text-white dark:bg-blue-800">
              <span className={`${chip} bg-white/20`}>
                <ShieldCheck size={22} aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-bold leading-tight">Secure online payments</h3>
                <p className="mt-1 text-xs leading-5 text-white/85">Verified on the server before a booking is marked Paid.</p>
              </div>
            </Tile>

            {/* 5. Flexible packages */}
            <Tile className="bg-sky-100 text-sky-950 sm:col-span-2 dark:bg-cyan-800 dark:text-cyan-50">
              <span className={`${chip} bg-sky-600 text-white dark:bg-cyan-300 dark:text-cyan-950`}>
                <Layers size={22} aria-hidden />
              </span>
              <div>
                <h3 className="text-xl font-bold">Flexible catering packages</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {events.map((e) => (
                    <span key={e} className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold dark:bg-white/10">
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </Tile>

            {/* 6. Booking management */}
            <Tile className="bg-rose-700 text-white sm:col-span-2 dark:bg-rose-800">
              <span className={`${chip} bg-white/15 text-rose-100`}>
                <LayoutDashboard size={22} aria-hidden />
              </span>
              <div>
                <h3 className="text-xl font-bold">Easy booking management</h3>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                  {stages.map((s, i) => (
                    <span key={s} className="flex items-center gap-1.5">
                      <span className={`rounded-full px-3 py-1 ${i === stages.length - 1 ? "bg-white text-rose-800" : "bg-white/15 text-white/85"}`}>
                        {s}
                      </span>
                      {i < stages.length - 1 && <ArrowRight size={12} className="text-white/40" aria-hidden />}
                    </span>
                  ))}
                </div>
              </div>
            </Tile>
          </div>
        </div>
      </div>
    </section>
  )
}