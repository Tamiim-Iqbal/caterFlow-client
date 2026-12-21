
import {
  PartyPopper,
  PhoneMissed,
  Route,
  type LucideIcon,
} from "lucide-react"

import Reveal from "./Reveal"

type Step = {
  icon: LucideIcon
  label: string
  title: string
  text: string
  tone: string
  card: string
  number: string
}

const story: Step[] = [
  {
    icon: PhoneMissed,
    label: "01 · The problem",
    title: "Too many calls, too little clarity",
    text: "Finding a caterer meant endless calls, unclear prices and paying before anything was delivered.",
    tone: "bg-blue-500/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300",
    card: "from-blue-500/[0.06] via-transparent to-transparent dark:from-blue-400/[0.07]",
    number: "text-blue-500/15 dark:text-blue-300/15",
  },
  {
    icon: Route,
    label: "02 · Our approach",
    title: "Everything in one place",
    text: "CaterFlow puts verified caterers, fixed-price packages and order tracking together on one platform.",
    tone: "bg-orange-500/10 text-orange-600 dark:bg-orange-400/10 dark:text-orange-300",
    card: "from-orange-500/[0.06] via-transparent to-transparent dark:from-orange-400/[0.07]",
    number: "text-orange-500/15 dark:text-orange-300/15",
  },
  {
    icon: PartyPopper,
    label: "03 · Today",
    title: "Book first, pay after",
    text: "Customers book in minutes, caterers manage requests from a dashboard, and payment follows the service.",
    tone: "bg-purple-500/10 text-purple-600 dark:bg-purple-400/10 dark:text-purple-300",
    card: "from-purple-500/[0.06] via-transparent to-transparent dark:from-purple-400/[0.07]",
    number: "text-purple-500/15 dark:text-purple-300/15",
  },
]

const highlights = [
  "Verified caterers",
  "Fixed prices",
  "Pay after service",
]

export default function StorySection() {
  return (
    <section className="section-container pb-24 pt-20 sm:pb-32 sm:pt-28">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Intro */}
        <Reveal className="lg:sticky lg:top-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Our story
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
            Built for the way events{" "}
            <span className="text-primary">really get catered.</span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
            Planning an event already has enough moving parts. We built
            CaterFlow so food is the one part you can stop worrying about.
          </p>

          <ul className="mt-8 flex max-w-md flex-wrap gap-2.5">
            {highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors duration-300 hover:border-primary/40 hover:text-primary"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Timeline */}
        <ol className="relative space-y-6 before:absolute before:bottom-10 before:left-6 before:top-10 before:w-px before:-translate-x-1/2 before:bg-gradient-to-b before:from-blue-400/50 before:via-orange-400/50 before:to-purple-400/50">
          {story.map((item, i) => {
            const Icon = item.icon

            return (
              <li key={item.label}>
                <Reveal delay={i * 0.12} className="relative pl-[4.5rem]">
                  <span
                    className={`absolute left-0 top-6 z-10 flex size-12 items-center justify-center rounded-2xl ring-4 ring-background ${item.tone} transition-transform duration-500 hover:rotate-6 hover:scale-110`}
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </span>

                  <article
                    className={`group relative overflow-hidden rounded-3xl border border-border bg-card bg-gradient-to-br ${item.card} p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 sm:p-7`}
                  >
                    <span
                      className={`pointer-events-none absolute -right-2 -top-8 text-8xl font-black ${item.number}`}
                    >
                      0{i + 1}
                    </span>

                    <div className="relative">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                        {item.label}
                      </p>

                      <h3 className="mt-3 text-xl font-extrabold tracking-tight sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
                        {item.text}
                      </p>
                    </div>

                    <div className="mt-6 h-1 w-10 rounded-full bg-border transition-all duration-500 group-hover:w-16 group-hover:bg-primary" />
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
