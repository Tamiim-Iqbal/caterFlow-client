import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CTASection() {
  return (
    <section className="section-container pb-20 sm:pb-28">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-emerald-800 px-6 py-10 text-white sm:px-14 sm:py-14 dark:bg-emerald-900">
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-10 -right-6 -z-10 select-none font-heading text-[6rem] font-extrabold leading-none text-white/[0.07] sm:text-[10rem]"
        >
          CaterFlow
        </span>

        <h2 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
          Run a catering business? List your packages on CaterFlow.
        </h2>
        <p className="mt-4 max-w-xl text-base text-emerald-50/85 sm:text-lg">
          Reach customers planning events, manage requests and bookings from one dashboard, and get paid after every completed event.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/register"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-emerald-900 transition hover:bg-emerald-50"
          >
            Become a Catering Partner
            <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/packages"
            className="inline-flex h-11 items-center rounded-full border border-white/50 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Browse packages
          </Link>
        </div>
      </div>
    </section>
  )
}