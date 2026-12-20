import { cn } from "@/lib/utils"

type Props = {
  children: React.ReactNode
  reverse?: boolean
  duration?: number
  gap?: string
  pauseOnHover?: boolean
  className?: string
}

export default function Marquee({
  children,
  reverse = false,
  duration = 40,
  gap = "2rem",
  pauseOnHover = false,
  className,
}: Props) {
  return (
    <div
      className={cn("marquee", pauseOnHover && "marquee-pause", className)}
      style={{ "--gap": gap, "--dur": `${duration}s` } as React.CSSProperties}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn("marquee-track", reverse && "marquee-reverse")}
        >
          {children}
        </div>
      ))}
    </div>
  )
}