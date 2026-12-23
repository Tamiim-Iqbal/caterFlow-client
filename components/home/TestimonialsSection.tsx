
"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { SearchX, Star } from "lucide-react"

import type { Testimonial } from "@/types/testimonial"

const SLIDE_DURATION = 1600
const SLIDE_DELAY = 5500

function Card({
  t,
  expanded,
  onToggle,
}: {
  t: Testimonial
  expanded: boolean
  onToggle: () => void
}) {
  const textRef = useRef<HTMLQuoteElement>(null)
  const [isLong, setIsLong] = useState(false)

  const initials = t.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")

  useEffect(() => {
    const el = textRef.current
    if (!el || expanded) return

    const check = () => setIsLong(el.scrollHeight > el.clientHeight + 1)
    check()

    const observer = new ResizeObserver(check)
    observer.observe(el)

    return () => observer.disconnect()
  }, [t.text, expanded])

  return (
    <figure className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card px-4 pb-2 pt-4 shadow-sm transition-all duration-700 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
      <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-primary/[0.07] blur-3xl transition-all duration-1000 group-hover:scale-150 group-hover:bg-primary/15" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/[0.03] to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

      <div className="relative mb-3 flex items-center justify-between">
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
              className={`transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 ${
                i < t.rating ? "" : "text-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        <span className="origin-center font-serif text-4xl leading-none text-primary/20 transition-all duration-700 group-hover:-translate-y-1 group-hover:scale-110 group-hover:text-primary/40 sm:text-5xl">
          “
        </span>
      </div>

      <div className="relative mb-1 min-h-[3.75rem] sm:min-h-[4.5rem]">
        <blockquote
          ref={textRef}
          className={`break-words text-xs leading-5 text-muted-foreground transition-colors duration-500 group-hover:text-foreground/80 sm:text-sm sm:leading-6 ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          {t.text}
        </blockquote>
      </div>

      <figcaption className="relative flex min-w-0 items-center gap-2 border-t border-border/60 pt-2 sm:gap-3 sm:pt-2.5">
        {t.image ? (
          <Image
            src={t.image}
            alt={t.name}
            width={40}
            height={40}
            className="size-8 shrink-0 rounded-full border border-primary/20 object-cover transition-transform duration-500 group-hover:scale-110 sm:size-9"
          />
        ) : (
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-[10px] font-bold text-primary transition-all duration-500 group-hover:scale-110 group-hover:border-primary/40 group-hover:bg-primary/15 sm:size-9 sm:text-xs">
            {initials}
          </span>
        )}

        <span className="min-w-0">
          <span className="block truncate text-xs font-semibold text-foreground sm:text-sm">
            {t.name}
          </span>
          <span className="block truncate text-[10px] text-muted-foreground sm:text-xs">
            {t.event}
          </span>
        </span>
      </figcaption>

      <div className="relative mt-1 flex h-4 justify-end">
        {isLong && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className="text-[10px] font-semibold leading-4 text-primary hover:underline sm:text-xs"
          >
            {expanded ? "View less" : "View more"}
          </button>
        )}
      </div>
    </figure>
  )
}

export default function TestimonialsSection({
  testimonials = [],
}: {
  testimonials?: Testimonial[]
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const [expandedKey, setExpandedKey] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [gap, setGap] = useState(16)

  const canSlide = testimonials.length > 3

  useEffect(() => {
    const updateStep = () => {
      const container = viewportRef.current
      if (!container) return

      const currentGap = window.innerWidth < 640 ? 8 : 16
      const styles = getComputedStyle(container)
      const width =
        container.clientWidth -
        parseFloat(styles.paddingLeft) -
        parseFloat(styles.paddingRight)

      setGap(currentGap)
      setStep((width - currentGap * 2) / 3 + currentGap)
    }

    updateStep()
    window.addEventListener("resize", updateStep)

    return () => window.removeEventListener("resize", updateStep)
  }, [testimonials.length])

  useEffect(() => {
    if (!canSlide || paused || expandedKey !== null) return

    const interval = setInterval(() => {
      setAnimate(true)
      setIndex((current) => {
        const base =
          current >= testimonials.length
            ? current - testimonials.length
            : current
        return base + 2
      })
    }, SLIDE_DELAY)

    return () => clearInterval(interval)
  }, [canSlide, testimonials.length, paused, expandedKey])

  return (
    <section className="overflow-hidden py-20 sm:py-28">
      <div className="section-container mb-12">
        <h2 className="max-w-2xl text-4xl font-extrabold sm:text-6xl">
          What our customers say
        </h2>
      </div>

      {!testimonials.length ? (
        <div className="section-container">
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-border py-16 text-center">
            <SearchX
              className="size-10 text-muted-foreground"
              aria-hidden
            />

            <h3 className="mt-4 text-xl font-bold">
              No testimonials yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Customer reviews are coming soon. Check back later to
              hear what our customers have to say.
            </p>
          </div>
        </div>
      ) : (
        <div
          ref={viewportRef}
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
            className="flex items-start gap-2 sm:gap-4"
            style={{
              transform: `translate3d(-${index * step}px, 0, 0)`,
              transition: animate
                ? `transform ${SLIDE_DURATION}ms cubic-bezier(0.45, 0, 0.2, 1)`
                : "none",
            }}
            onTransitionEnd={(e) => {
              if (e.target !== e.currentTarget) return

              if (index >= testimonials.length) {
                setAnimate(false)
                setIndex(index - testimonials.length)
                setExpandedKey(null)
              }
            }}
          >
            {(canSlide
              ? [...testimonials, ...testimonials, ...testimonials]
              : testimonials
            ).map((t, i) => {
              const key = `${t._id}-${i}`

              return (
                <div
                  key={key}
                  className="min-w-0 shrink-0"
                  style={{
                    width: step
                      ? `${step - gap}px`
                      : "calc((100% - 16px) / 3)",
                  }}
                >
                  <Card
                    t={t}
                    expanded={expandedKey === key}
                    onToggle={() =>
                      setExpandedKey(expandedKey === key ? null : key)
                    }
                  />
                </div>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
