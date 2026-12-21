import type { Category } from "@/types/category";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getPopularCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories/popular`);

  if (!response.ok) {
    throw new Error(`Failed to load popular categories (${response.status})`);
  }

  const result: { data: Category[] } = await response.json();

  return result.data;
};