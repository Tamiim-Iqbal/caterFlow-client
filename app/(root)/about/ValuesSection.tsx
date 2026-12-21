import { ChefHat, Receipt, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react"

import Reveal from "./Reveal"

type Value = {
  icon: LucideIcon
  title: string
  text: string
  tone: string
  chip: string
}

const values: Value[] = [
  {
    icon: ShieldCheck,
    title: "Trust",
    text: "Every caterer is reviewed and approved by our admin team before listing a single package.",
    tone: "bg-linear-to-br from-emerald-600 to-emerald-900 text-white dark:from-emerald-700 dark:to-emerald-900",
    chip: "bg-white/20 text-white",
  },
  {
    icon: Receipt,
    title: "Transparency",
    text: "Fixed prices shown up front, with no hidden costs and nothing to pay at booking.",
    tone: "bg-amber-100 text-amber-950 dark:bg-amber-900 dark:text-amber-50",
    chip: "bg-amber-600 text-white dark:bg-amber-400/20 dark:text-amber-200",
  },
  {
    icon: ChefHat,
    title: "Quality",
    text: "Menus prepared by professional caterers, with every order tracked through to completion.",
    tone: "bg-sky-700 text-white dark:bg-blue-900",
    chip: "bg-white/20 text-white",
  },
  {
    icon: Sparkles,
    title: "Simplicity",
    text: "Browse, request and book in a few clicks, then follow your order from one place.",
    tone: "bg-rose-100 text-rose-950 dark:bg-rose-900 dark:text-rose-50",
    chip: "bg-rose-600 text-white dark:bg-rose-400/20 dark:text-rose-200",
  },
]

export default function ValuesSection() {
  return (
    <section className="section-container pb-20 sm:pb-28">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="max-w-xl text-4xl font-extrabold sm:text-6xl">What we stand for</h2>
        <p className="max-w-sm text-muted-foreground">
          Four simple ideas shape every part of the platform, from how caterers join to how orders are paid.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => {
          const Icon = v.icon
          return (
            <Reveal key={v.title} delay={i * 0.08} className="h-full">
              <div
                className={`flex h-full min-h-[15rem] flex-col justify-between rounded-[1.75rem] p-7 shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_14px_34px_-16px_rgb(0_0_0/0.3)] transition-transform duration-300 hover:-translate-y-1 dark:ring-1 dark:ring-white/10 ${v.tone}`}
              >
                <span className={`flex size-11 items-center justify-center rounded-2xl ${v.chip}`}>
                  <Icon size={21} />
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-6 opacity-85">{v.text}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}