import Link from "next/link"
import { Mail, MapPin, Phone, UtensilsCrossed } from "lucide-react"

import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from "@/components/shared/BrandIcons"

// Quick Links
const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Catering Packages", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
]

// Bottom Links
const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Packages", href: "/packages" },
  { label: "Contact", href: "/contact" },
]

// Social Links
const socials = [
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon },
  { label: "YouTube", href: "https://youtube.com", icon: YoutubeIcon },
]

const headingClass = "text-sm font-bold text-white"
const linkClass = "transition hover:text-saffron"

export default function Footer() {
  return (
    <footer id="footer" className="mt-auto px-2 pb-2 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-[1.5rem] bg-pine-deep text-white sm:rounded-[2rem]">
        <span
          aria-hidden
          className="outline-text-inverse pointer-events-none absolute -bottom-3 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap font-heading text-[2.75rem] font-extrabold leading-none sm:-bottom-4 sm:text-[6.5rem] lg:text-[8.5rem]"
        >
          CaterFlow
        </span>

        {/* Main footer: 2 columns on mobile/tablet, 4 on desktop */}
        <div className="section-container grid grid-cols-2 gap-x-6 gap-y-7 pb-14 pt-8 sm:pb-24 sm:pt-10 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr] lg:gap-8 lg:pb-32">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-saffron text-stone-900">
                <UtensilsCrossed size={20} />
              </span>
              <span className="font-heading text-xl font-bold">CaterFlow</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
              Discover catering packages, book your event and pay after the service is delivered.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick Links">
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/65 sm:mt-4 sm:space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h3 className={headingClass}>Contact Info</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/65 sm:mt-4 sm:space-y-2.5">
              <li>
                <a href="mailto:hello@caterflow.com" className={`flex items-start gap-2 ${linkClass}`}>
                  <Mail size={15} className="mt-0.5 shrink-0 text-saffron" />
                  <span className="min-w-0 break-all">hello@caterflow.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+8801700000000" className={`flex items-start gap-2 ${linkClass}`}>
                  <Phone size={15} className="mt-0.5 shrink-0 text-saffron" />
                  <span>+880 1700-000000</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-saffron" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className={headingClass}>Connect With Us</h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/65 sm:mt-4">
              Follow us for event ideas, caterer highlights and updates.
            </p>
            <div className="mt-4 flex gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-saffron hover:bg-saffron hover:text-stone-900 sm:size-10"
                >
                  <Icon className="size-[17px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="section-container flex flex-col items-center justify-between gap-2 border-t border-white/10 py-3.5 text-xs text-white/50 sm:flex-row sm:py-4">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} CaterFlow. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}