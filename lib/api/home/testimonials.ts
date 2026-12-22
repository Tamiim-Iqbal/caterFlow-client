
import type { Testimonial } from "@/types/testimonial"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const getTestimonials = async (): Promise<Testimonial[]> => {
  try {
    const response = await fetch(`${BASE_URL}/testimonials`)

    if (!response.ok) {
      console.error(
        `Failed to load testimonials (${response.status})`
      )
      return []
    }

    const result: { data: Testimonial[] } = await response.json()

    return result.data ?? []
  } catch (error) {
    console.error("Testimonials API unavailable:", error)
    return []
  }
}
