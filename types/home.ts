export type CateringPackage = {
  _id: string
  name: string
  shortDescription: string
  image: string
  category: string
  pricePerPerson: number // BDT
  minGuests: number
  featured: boolean
}

export type Category = {
  _id: string
  name: string
  slug: string
  description: string
  image: string
  packageCount: number
}

export type Testimonial = {
  _id: string
  name: string
  event: string
  rating: number
  text: string
}