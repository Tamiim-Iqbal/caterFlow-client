import Reveal from "./Reveal"

const stats = [
  { value: "5", label: "Event categories" },
  { value: "100%", label: "Admin-approved caterers" },
  { value: "৳0", label: "Due at booking" },
  { value: "4", label: "Tracked order stages" },
]

export default function StatsBand() {
  return (
    <section className="section-container pb-20 sm:pb-28">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-sky-200 bg-sky-100 px-6 py-10 text-stone-900 sm:px-14 sm:py-14 dark:border-sky-900 dark:bg-sky-950 dark:text-white">
          <div className="absolute -right-16 -top-16 -z-10 size-64 rounded-full bg-sky-300/50 blur-[90px] dark:bg-sky-400/15" />

          <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col px-2 text-center sm:px-6 ${i > 0 ? "lg:border-l lg:border-sky-300 dark:lg:border-sky-900" : ""}`}
              >
                <dt className="order-2 mt-2 text-sm text-stone-600 dark:text-sky-100/70">{s.label}</dt>
                <dd className="order-1 font-heading text-5xl font-extrabold text-sky-800 sm:text-6xl dark:text-sky-300">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  )
}