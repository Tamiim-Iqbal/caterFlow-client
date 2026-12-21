
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ShieldCheck, UtensilsCrossed } from "lucide-react"

import Reveal from "./Reveal"

const photo = "https://images.unsplash.com"

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute -left-24 top-0 -z-10 size-96 rounded-full bg-emerald-400/20 blur-[120px] dark:bg-emerald-400/10" />
      <div className="absolute -right-24 bottom-0 -z-10 size-96 rounded-full bg-orange-300/30 blur-[120px] dark:bg-amber-300/10" />

      <div className="section-container grid items-center gap-12 pb-20 pt-10 sm:pb-28 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        {/* Text */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-brand-text">
              <UtensilsCrossed size={14} />
              About CaterFlow
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] sm:text-7xl">
              Catering for every event,{" "}
              <span className="text-primary">
                without the chaos.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              CaterFlow connects people planning events with verified
              caterers. Browse fixed-price packages, book in minutes and
              pay after the service is delivered.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/packages"
              className="group inline-flex h-12 shrink-0 items-center gap-3 rounded-full bg-primary py-1.5 pl-6 pr-1.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-colors duration-300 hover:bg-primary-hover hover:shadow-xl"
            >
              Explore Catering Packages
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight size={17} />
              </span>
            </Link>

            <Link
              href="/signup"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border-2 border-foreground/70 px-6 text-sm font-bold transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
            >
              Become a Catering Partner
            </Link>
          </Reveal>
        </div>

        {/* Photo collage */}
        <Reveal delay={0.12}>
          <div className="relative mx-auto h-[20rem] w-full max-w-xl sm:h-[28rem] lg:max-w-none">
            <div className="absolute right-0 top-0 h-[68%] w-[62%] overflow-hidden rounded-[2rem] shadow-(--shadow-pop)">
              <Image
                src={`${photo}/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80`}
                alt=""
                fill
                priority
                sizes="(min-width:1024px) 30vw, 60vw"
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-0 left-0 h-[52%] w-[50%] overflow-hidden rounded-[2rem] border-4 border-background shadow-(--shadow-pop)">
              <Image
                src={`${photo}/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80`}
                alt=""
                fill
                sizes="(min-width:1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-[6%] right-[6%] h-[26%] w-[30%] overflow-hidden rounded-3xl border-4 border-background shadow-(--shadow-pop)">
              <Image
                src={`${photo}/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80`}
                alt=""
                fill
                sizes="(min-width:1024px) 15vw, 30vw"
                className="object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute left-0 top-[8%] flex items-center gap-3 rounded-2xl border border-border bg-card/90 p-3 pr-4 shadow-(--shadow-pop) backdrop-blur">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ShieldCheck size={20} />
              </span>

              <div>
                <p className="text-sm font-bold leading-tight">
                  Verified partners
                </p>
                <p className="text-xs text-muted-foreground">
                  Approved by our admin team
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
