import { Suspense } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, SearchX, Users } from "lucide-react"

import { getFeaturedPackages } from "@/lib/api/home/featuredPackages"

async function FeaturedPackages() {
  const packages = await getFeaturedPackages()

  if (!packages.length) {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-dashed border-border py-16 text-center">
        <SearchX className="size-10 text-muted-foreground" aria-hidden />
        <h3 className="mt-4 text-xl font-bold">No packages yet</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Catering partners are adding their menus. Check back soon.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {packages.map((p) => (
        <article
          key={p._id}
          className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-1.5 hover:shadow-(--shadow-pop)"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={p.image}
              alt={p.name}
              fill
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur">
              {p.category}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
              {p.shortDescription}
            </p>

            <div className="mt-auto flex items-end justify-between gap-3 pt-6">
              <div>
                <p className="font-heading text-2xl font-extrabold">
                  ৳{p.pricePerPerson.toLocaleString("en-US")}
                  <span className="ml-1 text-xs font-medium text-muted-foreground">
                    per person
                  </span>
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users size={14} aria-hidden />
                  Min. {p.minGuests} guests
                </p>
              </div>

              <Link
                href={`/packages/${p._id}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover"
              >
                View Details
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

function PackagesSkeleton() {
  return (
    <div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      aria-busy="true"
      aria-label="Loading packages"
    >
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-3xl border border-border bg-card"
        >
          <div className="skeleton aspect-[4/3]" />
          <div className="space-y-3 p-6">
            <div className="skeleton h-6 w-2/3 rounded-md" />
            <div className="skeleton h-4 w-full rounded-md" />
            <div className="skeleton h-4 w-4/5 rounded-md" />
            <div className="skeleton mt-6 h-10 w-full rounded-full" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function PackagesSection() {
  return (
    <section className="section-container pb-20 sm:pb-28">
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h2 className="max-w-xl text-4xl font-extrabold sm:text-6xl">
          <span className="text-primary">Featured</span> catering packages
        </h2>

        <Link
  href="/packages"
  className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
>
  View All Packages <ArrowUpRight size={17} className="shrink-0" />
</Link>
      </div>

      <Suspense fallback={<PackagesSkeleton />}>
        <FeaturedPackages />
      </Suspense>
    </section>
  )
}
