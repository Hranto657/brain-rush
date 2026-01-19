const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";

const normalizeUrl = (path: string): string => {
  const cleanedBase = API_BASE_URL.replace(/\/+$/, "");
  const cleanedPath = path.replace(/^\/+/, "");
  return cleanedBase ? `${cleanedBase}/${cleanedPath}` : `/${cleanedPath}`;
};

export const getApiBaseUrl = (): string => API_BASE_URL;

export const apiFetch = (path: string, options: RequestInit = {}) => {
  if (!API_BASE_URL) {
    console.error("[API] VITE_API_BASE_URL is not set. Request aborted.");
    throw new Error("VITE_API_BASE_URL is not configured");
  }

  const url = normalizeUrl(path);

  const headers = new Headers(options.headers);

  const hasBody = options.body !== undefined && options.body !== null;
  if (hasBody && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(url, {
    credentials: "include",
    ...options,
    headers,
  });
};
