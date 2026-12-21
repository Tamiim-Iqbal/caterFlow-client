
import {
  CalendarCheck,
  Check,
  LayoutDashboard,
  type LucideIcon,
  ArrowUpRight,
} from "lucide-react"

import Reveal from "./Reveal"

type Role = {
  icon: LucideIcon
  title: string
  subtitle: string
  points: string[]
  chip: string
  check: string
  accent: string
  card: string
}

const roles: Role[] = [
  {
    icon: CalendarCheck,
    title: "Customers",
    subtitle: "Everything you need to plan your event",
    points: [
      "Browse packages by event type",
      "Request bookings with date and guest count",
      "Track orders from confirmation to completion",
      "Pay after the service is delivered",
    ],
    chip: "bg-violet-500/10 text-violet-600 dark:bg-violet-300/10 dark:text-violet-300",
    check: "bg-violet-500/10 text-violet-600 dark:bg-violet-300/10 dark:text-violet-300",
    accent:
      "from-violet-500/10 via-transparent to-transparent dark:from-violet-400/5",
    card: "dark:border-violet-300/10 dark:bg-[#191824]",
  },
  {
    icon: LayoutDashboard,
    title: "Catering Managers",
    subtitle: "Manage your catering business with ease",
    points: [
      "Create and update catering packages",
      "Accept or decline booking requests",
      "Manage orders through each preparation stage",
      "Monitor all bookings from one dashboard",
    ],
    chip: "bg-amber-500/10 text-amber-600 dark:bg-amber-300/10 dark:text-amber-300",
    check: "bg-amber-500/10 text-amber-600 dark:bg-amber-300/10 dark:text-amber-300",
    accent:
      "from-amber-500/10 via-transparent to-transparent dark:from-amber-400/5",
    card: "dark:border-amber-300/10 dark:bg-[#1c1a17]",
  },
]

export default function RolesSection() {
  return (
    <section className="section-container pb-20 sm:pb-28">
      <Reveal className="mb-12">
        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Built for everyone
          </span>

          <h2 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            One platform.
            <span className="text-primary"> Two roles.</span>
          </h2>
        </div>
      </Reveal>

      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-2">
        {roles.map((r, i) => {
          const Icon = r.icon

          return (
            <Reveal
              key={r.title}
              delay={i * 0.12}
              className="h-full"
            >
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card bg-gradient-to-br ${r.accent} p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 sm:p-9 ${r.card}`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex size-14 items-center justify-center rounded-2xl ${r.chip} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon size={26} strokeWidth={1.8} />
                  </span>

                  <ArrowUpRight
                    size={21}
                    className="text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </div>

                <div className="mt-7">
                  <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {r.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {r.subtitle}
                  </p>
                </div>

                <div className="my-7 h-px bg-border" />

                <ul className="space-y-4">
                  {r.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-6 text-card-foreground"
                    >
                      <span
                        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${r.check}`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>

                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <div
                    className={`h-1 w-12 rounded-full transition-all duration-500 group-hover:w-20 ${
                      i === 0 ? "bg-violet-500 dark:bg-violet-400/70" : "bg-amber-500 dark:bg-amber-400/70"
                    }`}
                  />
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
