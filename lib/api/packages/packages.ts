import type { CateringPackage } from "@/types/package";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getPackages = async ({
  search = "",
  signal,
}: { search?: string; signal?: AbortSignal } = {}): Promise<CateringPackage[]> => {
  if (!BASE_URL) throw new Error("API base URL is missing.");

  const query = search.trim()
    ? `?${new URLSearchParams({ search: search.trim() })}`
    : "";

  const response = await fetch(`${BASE_URL}/packages${query}`, {
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch packages (${response.status})`);
  }

  const result: { data: CateringPackage[] } = await response.json();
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

export const createBooking = async (data: Record<string, string>) => {
  const response = await fetch(`${BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message ?? `Booking failed (${response.status})`);
  }

  return result.data;
};