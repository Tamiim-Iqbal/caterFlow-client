"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { Check, CheckCircle2, ClipboardList, CalendarCheck, PartyPopper, Search, type LucideIcon } from "lucide-react"

/* ───────── Mini UI shown inside each step ───────── */

function SearchMock() {
  const rows = [
    ["Birthday Celebration Spread", "৳500"],
    ["Family Gathering Platter", "৳420"],
  ]
  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl bg-white p-4 text-stone-900 shadow-2xl">
      <div className="flex items-center gap-2 rounded-xl bg-stone-100 px-3 py-2.5 text-sm text-stone-500">
        <Search size={16} aria-hidden /> Birthday, 80 guests
      </div>
      <div className="flex flex-wrap gap-2 text-xs font-semibold">
        {["Birthday", "Under ৳500", "Min. 30 guests"].map((c) => (
          <span key={c} className="rounded-full bg-orange-100 px-3 py-1 text-orange-900">{c}</span>
        ))}
      </div>
      {rows.map(([n, p]) => (
        <div key={n} className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 px-3 py-2.5 text-sm">
          <span className="font-semibold">{n}</span>
          <span className="shrink-0 font-bold text-orange-700">{p}<small className="font-normal text-stone-500">/person</small></span>
        </div>
      ))}
    </div>
  )
}

function FormMock() {
  const fields = [["Event date", "24 Jan 2027"], ["Location", "Uttara, Dhaka"], ["Guests", "100"]]
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl bg-white p-4 text-stone-900 shadow-2xl">
      {fields.map(([l, v]) => (
        <div key={l} className="flex items-center justify-between rounded-xl bg-stone-100 px-3 py-2.5 text-sm">
          <span className="text-stone-500">{l}</span>
          <span className="font-semibold">{v}</span>
        </div>
      ))}
      <div className="flex items-center justify-between rounded-xl bg-emerald-900 px-3 py-3 text-sm text-white">
        <span className="text-emerald-200">৳500 × 100</span>
        <span className="font-heading text-lg font-extrabold">৳50,000</span>
      </div>
    </div>
  )
}

function StatusMock() {
  const stages = ["Confirmed", "Preparation", "In Progress", "Completed"]
  return (
    <div className="w-full max-w-xs rounded-2xl bg-stone-950 p-5 text-white shadow-2xl">
      <p className="mb-5 text-xs text-white/60">Booking status</p>
      <div className="relative flex justify-between">
        <div className="absolute left-4 right-4 top-4 h-0.5 bg-white/15" />
        <motion.div
          className="absolute left-4 top-4 h-0.5 origin-left bg-emerald-400 shadow-[0_0_12px_var(--color-emerald-400)]"
          style={{ width: "calc(100% - 2rem)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 0.66 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        {stages.map((s, i) => (
          <div key={s} className="relative z-10 flex w-16 flex-col items-center gap-2 text-center">
            <span
              className={`flex size-8 items-center justify-center rounded-full border text-xs ${
                i < 2
                  ? "border-emerald-400 bg-emerald-400 text-emerald-950"
                  : i === 2
                    ? "border-emerald-400 bg-stone-950 text-emerald-300 ring-4 ring-emerald-400/25"
                    : "border-white/20 bg-stone-950 text-white/40"
              }`}
            >
              {i < 2 ? <Check size={15} /> : i + 1}
            </span>
            <span className={`text-[10px] leading-tight ${i <= 2 ? "text-white" : "text-white/50"}`}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PayMock() {
  return (
    <div className="w-full max-w-xs space-y-4 rounded-2xl bg-white p-5 text-stone-900 shadow-2xl">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
        <CheckCircle2 size={14} aria-hidden /> Event completed
      </span>
      <div>
        <p className="text-xs text-stone-500">Total to pay</p>
        <p className="font-heading text-4xl font-extrabold">৳50,000</p>
      </div>
      <div className="rounded-xl bg-stone-900 py-3 text-center text-sm font-bold text-white">Pay securely</div>
      <p className="text-center text-[11px] text-stone-500">One payment. No advance, no deposit.</p>
    </div>
  )
}

/* ───────── Steps ───────── */

type Step = {
  title: string
  text: string
  points: string[]
  icon: LucideIcon
  tone: string
  panel: string
  Mock: () => React.JSX.Element
}

const steps: Step[] = [
  {
    title: "Explore catering packages",
    text: "Search by category, guest count or budget. Every package shows a fixed price per person.",
    points: ["Filter by price range", "Full menu on every package"],
    icon: Search,
    tone: "bg-orange-200 text-orange-950",
    panel: "bg-orange-300/60",
    Mock: SearchMock,
  },
  {
    title: "Submit your event requirements",
    text: "Tell the caterer your date, location, guest count and any special requests.",
    points: ["Total is calculated for you", "No payment at this stage"],
    icon: ClipboardList,
    tone: "bg-emerald-100 text-emerald-950",
    panel: "bg-emerald-200/70",
    Mock: FormMock,
  },
  {
    title: "Get your booking confirmed",
    text: "The catering manager reviews your request and accepts it. You can follow every stage.",
    points: ["Live status in your dashboard", "Notified when accepted"],
    icon: CalendarCheck,
    tone: "bg-sky-200 text-sky-950",
    panel: "bg-sky-300/60",
    Mock: StatusMock,
  },
  {
    title: "Enjoy your event, then pay",
    text: "Once the manager marks your event completed, pay the full amount securely online.",
    points: ["One payment, no advance", "Receipt in your payment history"],
    icon: PartyPopper,
    tone: "bg-rose-200 text-rose-950",
    panel: "bg-rose-300/60",
    Mock: PayMock,
  },
]

function StepCard({
  step,
  index,
  total,
  progress,
}: {
  step: Step
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.05])
  const Icon = step.icon
  const { Mock } = step

  return (
    <div className="sticky mb-[18vh] last:mb-0" style={{ top: `calc(6rem + ${index * 1.4}rem)` }}>
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className={`relative grid overflow-hidden rounded-[2rem] shadow-(--shadow-pop) ring-1 ring-black/5 md:min-h-[22rem] md:grid-cols-[1.05fr_0.95fr] ${step.tone}`}
      >
        {/* left: copy */}
        <div className="relative flex flex-col justify-between gap-8 p-7 sm:p-10">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-3 right-6 select-none font-heading text-[8rem] font-extrabold leading-none opacity-[0.12]"
          >
            {index + 1}
          </span>

          <span className="relative flex size-12 items-center justify-center rounded-2xl bg-black/10">
            <Icon size={24} aria-hidden />
          </span>

          <div className="relative">
            <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">{step.title}</h3>
            <p className="mt-3 max-w-md leading-7 opacity-85">{step.text}</p>
            <ul className="mt-5 space-y-2 text-sm font-semibold">
              {step.points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-black/15">
                    <Check size={12} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* right: product mock, slightly tilted like the reference */}
        <div className={`flex items-center justify-center p-6 sm:p-10 ${step.panel}`}>
          <div className="w-full max-w-xs transition duration-500 md:[transform:perspective(1100px)_rotateY(-9deg)_rotateX(4deg)] md:hover:[transform:perspective(1100px)_rotateY(0)_rotateX(0)]">
            <Mock />
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })

  return (
    <section id="how-it-works" className="section-container pt-8 pb-20 sm:pt-5 sm:pb-28">
      <div className="max-w-2xl">
        <h2 className="text-4xl font-extrabold sm:text-6xl">How CaterFlow works</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          From first search to the last plate, in four clear steps.
        </p>
      </div>

      <div ref={ref} className="relative mt-14">
        {steps.map((s, i) => (
          <StepCard key={s.title} step={s} index={i} total={steps.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}