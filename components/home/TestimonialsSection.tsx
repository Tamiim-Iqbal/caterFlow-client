
"use client"

import { useEffect, useState } from "react"
import { Star } from "lucide-react"

import type { Testimonial } from "@/types/home"

function Card({ t }: { t: Testimonial }) {
  const initials = t.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")

  return (
    <figure className="group relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-3xl border border-border/70 bg-card p-4 shadow-sm transition-all duration-500 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 sm:p-6">
      {/* Animated glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-primary/[0.07] blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-primary/15" />

      {/* Bottom gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Rating and quote */}
      <div className="relative flex items-center justify-between">
        <div
          className="flex gap-0.5 text-amber-500 sm:gap-1"
          aria-label={`${t.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={15}
              strokeWidth={1.8}
              fill={i < t.rating ? "currentColor" : "none"}
              className={`transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 ${
                i < t.rating ? "" : "text-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        <span className="origin-center font-serif text-4xl leading-none text-primary/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-primary/40 sm:text-5xl">
          “
        </span>
      </div>

      {/* Testimonial */}
      <blockquote className="relative line-clamp-3 text-xs leading-5 text-muted-foreground transition-colors duration-300 group-hover:text-foreground/80 sm:text-sm sm:leading-6">
        {t.text}
      </blockquote>

      {/* Customer information */}
      <figcaption className="relative flex min-w-0 items-center gap-2 border-t border-border/60 pt-3 sm:gap-3 sm:pt-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-[10px] font-bold text-primary transition-all duration-300 group-hover:scale-110 group-hover:border-primary/40 group-hover:bg-primary/15 sm:size-9 sm:text-xs">
          {initials}
        </span>

        <span className="min-w-0">
          <span className="block truncate text-xs font-semibold text-foreground sm:text-sm">
            {t.name}
          </span>
          <span className="block truncate text-[10px] text-muted-foreground sm:text-xs">
            {t.event}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}

export default function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[]
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const updateStep = () => {
      const width = window.innerWidth
      const container = document.querySelector(
        "[data-testimonial-viewport]"
      )

      if (!container) return

      const containerWidth = container.clientWidth
      const gap = width < 640 ? 8 : 16

      setStep((containerWidth - gap * 2) / 3 + gap)
    }

    updateStep()

    window.addEventListener("resize", updateStep)

    return () => window.removeEventListener("resize", updateStep)
  }, [])

  useEffect(() => {
    if (testimonials.length <= 3 || paused) return

    const interval = setInterval(() => {
      setIndex((current) =>
        current >= testimonials.length - 1 ? 0 : current + 1
      )
    }, 3500)

    return () => clearInterval(interval)
  }, [testimonials.length, paused])

  if (!testimonials.length) return null

  const loopedTestimonials = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ]

  return (
    <section className="overflow-hidden py-20 sm:py-28">
      {/* Section heading */}
      <div className="section-container mb-12">
        <h2 className="max-w-2xl text-4xl font-extrabold sm:text-6xl">
          What our customers say
        </h2>
      </div>

      {/* Testimonials slider */}
      <div
        data-testimonial-viewport
        className="section-container overflow-hidden py-3"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setPaused(false)
          }
        }}
      >
        <div
          className="flex gap-2 sm:gap-4"
          style={{
            transform: `translate3d(-${index * step}px, 0, 0)`,
            transition: "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {loopedTestimonials.map((t, i) => (
            <div
              key={`${t._id}-${i}`}
              className="min-w-0 shrink-0"
              style={{
                width: step ? `${step - (window.innerWidth < 640 ? 8 : 16)}px` : "calc((100% - 16px) / 3)",
              }}
            >
              <Card t={t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
