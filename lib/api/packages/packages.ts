import { api } from "../home/client";
import type { CateringPackage } from "@/types/package";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export type PackageList = { items: CateringPackage[]; total: number; page: number; pages: number; businesses: string[] };

export const getPackages = async (query: string, signal?: AbortSignal): Promise<PackageList> => {
  if (!BASE_URL) throw new Error("API base URL is missing.");

  const response = await fetch(`${BASE_URL}/packages?${query}`, { cache: "no-store", signal });
  if (!response.ok) throw new Error(`Failed to fetch packages (${response.status})`);

  const result: { data: PackageList } = await response.json();
  return result.data;
};

export const getPackage = async (id: string): Promise<CateringPackage> => {
  const response = await fetch(
    `${BASE_URL}/packages/${encodeURIComponent(id)}`
  );

  if (!response.ok) {
    throw new Error(`Failed to load package details (${response.status})`);
  }

  const result: { data: CateringPackage } = await response.json();
  return result.data;
};

export const createBooking = (data: Record<string, string>) =>
  api<{ id: string }>("/bookings", "POST", data);