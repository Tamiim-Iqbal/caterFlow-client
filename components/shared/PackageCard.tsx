import Image from "next/image"
import Link from "next/link"
import { Store, Users } from "lucide-react"

import type { CateringPackage } from "@/types/package"

export default function PackageCard({
  pkg: p,
  className = "bg-card",
}: {
  pkg: CateringPackage
  className?: string
}) {
  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-border transition duration-300 hover:shadow-(--shadow-pop) ${className}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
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
        <p className="mt-3 flex items-center gap-2 text-sm font-medium">
          <Store size={16} className="shrink-0 text-primary" aria-hidden />
          {p.businessName}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-3 border-t border-border pt-4">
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
              className="inline-flex h-10 shrink-0 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}