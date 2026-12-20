import packages from "@/fake-data/packages.json"
import categories from "@/fake-data/categories.json"
import testimonials from "@/fake-data/testimonials.json"
import type {
  CateringPackage,
  Category,
  Testimonial,
} from "@/types/home"

/**
 * HOME PAGE DATA LAYER
 * Every function below reads from /fake-data today.
 * When the Express API is ready, replace only the body of each function with
 * the fetch() line shown in its TODO. Components never need to change.
 */

// const API_URL = process.env.NEXT_PUBLIC_API_URL

// Fake latency so the loading skeleton is visible. Delete with the fake data.
const wait = (ms = 600) => new Promise((r) => setTimeout(r, ms))

export async function getFeaturedPackages(): Promise<CateringPackage[]> {
  // TODO(API): const res = await fetch(`${API_URL}/packages?featured=true&limit=6`, { next: { revalidate: 60 } })
  //            if (!res.ok) throw new Error("Failed to load packages"); return res.json()
  await wait()
  return (packages as CateringPackage[]).filter((p) => p.featured).slice(0, 6)
}

export async function getCategories(): Promise<Category[]> {
  // TODO(API): fetch(`${API_URL}/categories`, { next: { revalidate: 300 } })
  return categories as Category[]
}

export async function getTestimonials(): Promise<Testimonial[]> {
  // TODO(API): fetch(`${API_URL}/reviews?limit=6`, { next: { revalidate: 300 } })
  return testimonials as Testimonial[]
}