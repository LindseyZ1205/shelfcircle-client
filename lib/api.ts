export const API_URL = (process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "development" ? "http://localhost:4001" : "")).replace(/\/$/, "");
export class ApiError extends Error { constructor(message: string, public status: number) { super(message); } }
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  if (!API_URL) throw new Error("The community server is not configured yet. Please try again later.");
  const response = await fetch(`${API_URL}${path}`, { ...options, credentials: "include", headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers } });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(data?.message || `Request failed (${response.status}). Please try again.`, response.status);
  return data as T;
}
export const send = <T>(path: string, method: string, body?: unknown) => api<T>(path, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
export const errorText = (cause: unknown) => cause instanceof Error ? cause.message : "Something went wrong. Please try again.";
