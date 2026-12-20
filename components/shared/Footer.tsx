"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, MapPin, Phone, UtensilsCrossed } from "lucide-react"

import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from "@/components/shared/BrandIcons"

const quick = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
]
const account = [
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
  { label: "Become a Partner", href: "/register" },
]
const socials = [
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon },
  { label: "YouTube", href: "https://youtube.com", icon: YoutubeIcon },
]

export default function Footer() {
  const [email, setEmail] = useState("")
  const [done, setDone] = useState(false)

  // UI only (per assignment). Wire to an API route later.
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setDone(true)
  }

  return (
    <footer className="mt-auto px-2 pb-2 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-pine-deep text-white">
        <span
          aria-hidden
          className="outline-text-inverse pointer-events-none absolute -bottom-4 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap font-heading text-[3.5rem] font-extrabold leading-none sm:text-[6.5rem] lg:text-[8.5rem]"
        >
          CaterFlow
        </span>

        <div className="section-container grid gap-8 pb-20 pt-10 sm:pb-28 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] lg:pb-32">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-saffron text-stone-900">
                <UtensilsCrossed size={20} />
              </span>
              <span className="font-heading text-xl font-bold">CaterFlow</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
              Discover catering packages, book your event and pay after the service is delivered.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2"><MapPin size={15} /> Dhaka, Bangladesh</li>
              <li className="flex items-center gap-2"><Phone size={15} /> +880 1700-000000</li>
              <li className="flex items-center gap-2"><Mail size={15} /> hello@caterflow.com</li>
            </ul>
          </div>

          {[{ title: "Quick links", links: quick }, { title: "Account", links: account }].map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-bold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition hover:text-saffron">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="text-sm font-bold">Get event ideas and offers</h3>
            {done ? (
              <p className="mt-4 rounded-xl bg-white/10 px-4 py-3 text-sm text-saffron" role="status">
                Thanks. You are on the list.
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-4 flex gap-2">
                <label htmlFor="newsletter" className="sr-only">Email address</label>
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-saffron"
                />
                <button type="submit" className="h-11 shrink-0 rounded-full bg-saffron px-5 text-sm font-bold text-stone-900 transition hover:bg-amber-300">
                  Subscribe
                </button>
              </form>
            )}
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-saffron hover:bg-saffron hover:text-stone-900"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="section-container border-t border-white/10 py-4 text-xs text-white/50">
          © {new Date().getFullYear()} CaterFlow. All rights reserved.
        </div>
      </div>
    </footer>
  )
}