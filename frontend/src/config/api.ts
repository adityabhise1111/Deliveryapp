/**
 * Normalized backend API base URL from Vite environment variables (without trailing slash).
 */
const rawBaseUrl = (
  import.meta.env.VITE_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  ''
) as string;

export const BASE_URL = rawBaseUrl.trim().replace(/\/+$/, '');
