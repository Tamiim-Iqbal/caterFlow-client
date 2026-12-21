import type { Metadata } from "next"

import StorySection from "./StorySection"
import StatsBand from "./StatsBand"
import ValuesSection from "./ValuesSection"
import RolesSection from "./RolesSection"
import CTASection from "@/components/home/CTASection"
import AboutHero from "./AboutHero"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "CaterFlow connects people planning events with verified caterers. Learn how we make booking catering simple, transparent and trusted.",
}

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <StorySection />
      <StatsBand />
      <ValuesSection />
      <RolesSection />
      <CTASection />
    </main>
  )
}