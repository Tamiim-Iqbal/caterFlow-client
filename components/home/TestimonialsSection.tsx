import { Star } from "lucide-react"

import Marquee from "@/components/shared/Marquee"
import type { Testimonial } from "@/types/home"

function Card({ t }: { t: Testimonial }) {
  const initials = t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")
  return (
    <figure className="flex h-52 w-[22rem] shrink-0 flex-col justify-between rounded-3xl border border-border bg-card p-6">
      <div className="flex gap-0.5 text-primary" aria-label={`${t.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={15} fill={i < t.rating ? "currentColor" : "none"} />
        ))}
      </div>
      <blockquote className="line-clamp-3 text-sm leading-6 text-card-foreground">{t.text}</blockquote>
      <figcaption className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-brand-text">
          {initials}
        </span>
        <span>
          <span className="block text-sm font-semibold">{t.name}</span>
          <span className="block text-xs text-muted-foreground">{t.event}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export default function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null
  const mid = Math.ceil(testimonials.length / 2)
  const rows = [testimonials.slice(0, mid), testimonials.slice(mid)].filter((r) => r.length)

  return (
    <section className="overflow-x-clip py-20 sm:py-28">
      <div className="section-container mb-12">
        <h2 className="max-w-2xl text-4xl font-extrabold sm:text-6xl">What our customers say</h2>
      </div>
      <div className="space-y-5">
        {rows.map((row, i) => (
          <Marquee key={i} reverse={i === 1} duration={55} gap="1.25rem" pauseOnHover>
            {row.map((t) => (
              <Card key={t._id} t={t} />
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  )
}