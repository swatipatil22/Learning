/** Base URL for API calls (empty = same-origin, e.g. Ingress or Vite proxy). */
export function getApiBase(): string {
  return import.meta.env.VITE_API_BASE ?? "";
}
