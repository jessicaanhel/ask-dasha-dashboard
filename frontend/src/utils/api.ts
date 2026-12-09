// Empty: the API is on the same site (Caddy in production, the Vite proxy in development)
export const API_URL = import.meta.env.VITE_API_URL ?? '';

export const apiFetch = (path: string, init?: RequestInit) => fetch(`${API_URL}${path}`, init);
