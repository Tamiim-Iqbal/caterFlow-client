"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { SearchX } from "lucide-react"
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion"
import type { Category } from "@/types/category"

/** Mobile only: cards sit on a ring that keeps turning */
function Ring({ items }: { items: Category[] }) {
  const rotate = useMotionValue(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const controls = animate(rotate, rotate.get() + 360, { duration: 30, ease: "linear", repeat: Infinity })
    return () => controls.stop()
  }, [reduce, rotate])

  const step = 360 / items.length

  return (
    <div className="relative h-[250px] w-full [perspective:1400px] md:hidden">
      <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: "rotateX(-6deg)" }}>
        <motion.div
          style={{ rotateY: rotate, transformStyle: "preserve-3d" }}
          className="absolute left-1/2 top-1/2 -ml-[70px] -mt-[95px] h-[190px] w-[140px]"
        >
          {items.map((c, i) => (
            <Link
              key={c._id}
              href={`/packages?category=${encodeURIComponent(c.name)}`}
              className="absolute inset-0 overflow-hidden rounded-2xl bg-pine-deep shadow-xl [backface-visibility:hidden]"
              style={{ transform: `rotateY(${i * step}deg) translateZ(170px)` }}
            >
              <Image src={c.image} alt={c.name} fill sizes="140px" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <h3 className="text-sm font-bold leading-tight">{c.name}</h3>
                <p className="mt-0.5 text-xs text-white/70">{c.packageCount} packages</p>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default function CategoriesSection({
  categories,
}: {
  categories: Category[]
}) {
  const [active, setActive] = useState(0)

  if (!categories.length) {
    return (
      <section className="section-container pt-20 pb-20 sm:pb-35">
        <div className="mb-10">
          <h2 className="max-w-xl text-4xl font-extrabold sm:text-6xl">
            <span className="text-primary">Popular</span> categories
          </h2>
        </div>

        <div className="flex flex-col items-center rounded-3xl border border-dashed border-border py-16 text-center">
          <SearchX className="size-10 text-muted-foreground" aria-hidden />

          <h3 className="mt-4 text-xl font-bold">
            No categories yet
          </h3>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Catering categories are being added. Check back soon.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="section-container pt-20 pb-20 sm:pb-35">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="max-w-xl text-4xl font-extrabold sm:text-6xl">
          <span className="text-primary">Popular</span> categories
        </h2>
      </div>

      <Ring items={categories} />

      <div className="hidden gap-3 md:grid md:grid-cols-2 lg:flex lg:h-[30rem]">
        {categories.map((c, i) => {
          const open = i === active

          return (
            <Link
              key={c._id}
              href={`/packages?category=${encodeURIComponent(c.name)}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative h-64 overflow-hidden rounded-3xl bg-pine lg:h-auto lg:min-w-0 lg:transition-[flex] lg:duration-500 lg:ease-out ${
                open ? "lg:flex-[4]" : "lg:flex-1"
              }`}
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(min-width:1024px) 40vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                <div className="min-w-0">
                  <h3 className="text-xl font-bold leading-tight lg:whitespace-nowrap">
                    {c.name}
                  </h3>

                  <p
                    className={`mt-2 max-w-xs text-sm text-white/75 transition-all duration-300 ${
                      open
                        ? "lg:max-h-20 lg:opacity-100"
                        : "lg:max-h-0 lg:opacity-0"
                    } lg:overflow-hidden`}
                  >
                    {c.description} {c.packageCount} packages.
                  </p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}