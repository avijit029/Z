/** Server-only helpers for the admin session cookie and the backend URL. */
export const SESSION_COOKIE = "zcms_token";
export const CMS_API = process.env.CMS_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
