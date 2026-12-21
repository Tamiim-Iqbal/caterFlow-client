const BASE_URL = process.env.BASE_URL

export const getTestimonials = async () => {
  const response = await fetch(`${BASE_URL}/testimonials`)

  if (!response.ok) {
    throw new Error(
      `Failed to load testimonials (${response.status})`
    )
  }

  return response.json()
}