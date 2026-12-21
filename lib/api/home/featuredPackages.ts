import type { CateringPackage } from "@/types/package";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getFeaturedPackages = async () => {
  const response = await fetch(`${BASE_URL}/packages/featured`);

  if (!response.ok) {
    throw new Error(`Failed to load featured packages (${response.status})`);
  }

  const result: { data: CateringPackage[] } = await response.json();

  return result.data;
};