import Image from "next/image"

import Reveal from "./Reveal"

const shots = [
  ["photo-1555939594-58d7cb561ad1", "sm:mt-10"],
  ["photo-1414235077428-338989a2e8c0", ""],
  ["photo-1565299624946-b28f40a0ae38", "sm:mt-10"],
]

export default function AboutHero() {
  return (
    <section className="section-container pt-12 pb-20 text-center sm:pt-16">
      <Reveal>
        <p className="text-sm font-bold text-brand-text">About CaterFlow</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold sm:text-6xl">
          Good food brings people <span className="text-primary">together.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          We connect people planning events with verified caterers, so you can spend the day with your guests.
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
        {shots.map(([id, offset], i) => (
          <Reveal key={id} delay={0.1 * i} className={offset}>
            <div className="relative h-44 overflow-hidden rounded-t-full rounded-b-3xl sm:h-80">
              <Image src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`} alt="" fill
                priority sizes="33vw" className="object-cover transition duration-700 hover:scale-105" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}