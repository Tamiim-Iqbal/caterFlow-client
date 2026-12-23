
"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { SearchX } from "lucide-react"
import type { Category } from "@/types/category"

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

      <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:h-[30rem]">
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
