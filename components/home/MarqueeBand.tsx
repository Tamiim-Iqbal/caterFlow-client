import { UtensilsCrossed } from "lucide-react"
import Marquee from "@/components/shared/Marquee"

const items = [
  "Fixed price per person",
  "See the full menu first",
  "Pay after the event",
  "Verified catering partners",
  "Live booking status",
]

export default function MarqueeBand() {
  return (
    <div className="overflow-x-clip py-5">
      <div className="bg-emerald-800 py-3.5 text-white dark:bg-emerald-900">
        <Marquee duration={15} gap="var(--marquee-gap)" className="[--marquee-gap:2rem] sm:[--marquee-gap:4rem]">
          {items.map((t) => (
            <span key={t} className="flex items-center gap-8 sm:gap-16  whitespace-nowrap font-heading text-lg font-bold">
              {t}
              <UtensilsCrossed size={18} className="text-emerald-300" aria-hidden />
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  )
}