
import HeroSection from "@/components/home/HeroSection"
import MarqueeBand from "@/components/home/MarqueeBand"
import HowItWorks from "@/components/home/HowItWorks"
import CategoriesSection from "@/components/home/CategoriesSection"
import PackagesSection from "@/components/home/PackagesSection"
import WhyChooseUs from "@/components/home/WhyChooseUs"
import TestimonialsSection from "@/components/home/TestimonialsSection"
import CTASection from "@/components/home/CTASection"

import { getPopularCategories } from "@/lib/api/home/popularCategories"
import { getTestimonials } from "@/lib/api/home/testimonials"

export default async function Home() {
  const [categories, testimonials] = await Promise.all([
    getPopularCategories(),
    getTestimonials(),
  ])

  return (
    <main>
      <HeroSection categories={categories} />
      <MarqueeBand />
      <CategoriesSection categories={categories} />
      <PackagesSection />
      <HowItWorks />
      <WhyChooseUs />
      <TestimonialsSection testimonials={testimonials} />
      <CTASection />
    </main>
  )
}
