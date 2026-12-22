"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"

import Marquee from "@/components/shared/Marquee"
import type { Category } from "@/types/category"

const ease = [0.16, 1, 0.3, 1] as const

/** One masked line that slides up into place */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/** 3D carousel: cards sit on a ring that keeps turning; hover pauses it */
function Ring({ items }: { items: Category[] }) {
  const rotate = useMotionValue(0)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    const controls = animate(rotate, rotate.get() + 360, {
      duration: 50,
      ease: "linear",
      repeat: Infinity,
    })
    return () => controls.stop()
  }, [reduce, paused, rotate])

  const step = 360 / Math.max(items.length, 1)

  return (
    <div
      className="relative mx-auto h-[250px] w-full [perspective:1400px] sm:h-[310px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="absolute inset-0 [transform-style:preserve-3d]"
        style={{ transform: "rotateX(-6deg)" }}
      >
        <motion.div
          style={{ rotateY: rotate, transformStyle: "preserve-3d" }}
          className="absolute left-1/2 top-1/2 -ml-[72px] -mt-[96px] h-[192px] w-[144px] [--r:190px] sm:-ml-[88px] sm:-mt-[115px] sm:h-[230px] sm:w-[176px] sm:[--r:310px]"
        >
          {items.map((c, i) => (
            <article
              key={c._id}
              className="absolute inset-0 overflow-hidden rounded-2xl border border-black/10 bg-pine-deep shadow-xl [backface-visibility:hidden] dark:border-white/15"
              style={{ transform: `rotateY(${i * step}deg) translateZ(var(--r))` }}
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="176px"
                className="object-cover"
                priority={i < 2}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                <h3 className="text-base font-bold leading-tight">{c.name}</h3>
                <p className="mt-0.5 text-xs text-white/70">{c.packageCount} packages</p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default function HeroSection({ categories }: { categories: Category[] }) {
  return (
    <section className="px-2 pb-2 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-secondary text-foreground dark:bg-pine dark:text-white">
        {/* backdrop glow */}
        <div className="absolute left-1/2 top-[60%] -z-10 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron/30 blur-[130px] dark:bg-saffron/20" />

        <div className="mx-auto w-[92%] max-w-4xl pt-10 text-center sm:pt-14">
          <h1 className="text-4xl font-extrabold leading-[1.04] sm:text-6xl lg:text-7xl">
            <Line delay={0.1}>Make every gathering</Line>
            <Line delay={0.22}>
              <span className="text-primary">taste special.</span>
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg dark:text-white/70"
          >
            Compare catering packages, see every dish and the price per person,
            then book your event. You pay only after the food is served.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/packages"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary py-1.5 pl-6 pr-1.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:bg-primary-hover hover:shadow-xl"
            >
              Explore Catering Packages
              <span className="flex size-9 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight size={17} />
              </span>
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border-2 border-foreground/70 px-6 text-sm font-bold transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
            >
              Become a Catering Partner
            </Link>
          </motion.div>
        </div>

        {/* stage: hollow marquee text behind, 3D ring in front */}
        <div className="relative mt-2 pb-6 sm:pb-8">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none" aria-hidden>
            <Marquee duration={60} gap="3rem">
              {["Weddings", "Birthdays", "Corporate", "Outdoor", "Family"].map((t) => (
                <span key={t} className="outline-text font-heading text-[5.5rem] font-extrabold leading-none sm:text-[8.5rem]">
                  {t}
                </span>
              ))}
            </Marquee>
          </div>
          {categories.length > 0 && <Ring items={categories} />}
        </div>
      </div>
    </section>
  )
}