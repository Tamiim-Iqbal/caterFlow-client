import type { Testimonial } from "@/types/testimonial"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const getTestimonials = async () => {
  const response = await fetch(`${BASE_URL}/testimonials`)

  if (!response.ok) {
    throw new Error(
      `Failed to load testimonials (${response.status})`
    )
  }

  const result: { data: Testimonial[] } = await response.json()

  return result.data
}
