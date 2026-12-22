
import type { CateringPackage } from "@/types/package";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getFeaturedPackages = async (): Promise<CateringPackage[]> => {
  try {
    const response = await fetch(`${BASE_URL}/packages/featured`);

    if (!response.ok) {
      console.error(
        `Failed to load featured packages (${response.status})`
      );
      return [];
    }

    const result: { data: CateringPackage[] } = await response.json();

    return result.data ?? [];
  } catch (error) {
    console.error("Featured packages API unavailable:", error);
    return [];
  }
};
