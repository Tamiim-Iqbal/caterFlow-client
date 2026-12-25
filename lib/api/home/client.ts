const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const auth = await fetch("/api/auth/token");
  const { token } = await auth.json().catch(() => ({ token: null }));

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    cache: "no-store",
    headers: {
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message ?? `Request failed (${res.status})`);
  return result.data as T;
}