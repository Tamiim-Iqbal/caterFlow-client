import type { Category } from "@/types/category";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getPopularCategories = async (): Promise<Category[]> => {
  try {
    const response = await fetch(`${BASE_URL}/categories/popular`);

    if (!response.ok) {
      console.error(
        `Failed to load popular categories (${response.status})`
      );
      return [];
    }

    const result: { data: Category[] } = await response.json();

    return result.data ?? [];
  } catch (error) {
    console.error("Popular categories API unavailable:", error);
    return [];
  }
};
