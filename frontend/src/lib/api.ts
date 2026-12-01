/**
 * API client — the single place the frontend talks to the (future) Python backend.
 *
 * Set NEXT_PUBLIC_API_URL in .env.local (e.g. http://localhost:8000) once the
 * backend is running. Until then, calls resolve locally so the UI still works.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  message: string;
  /** lead type shown in the CMS: contact, trial, demo, partner */
  kind?: string;
  /** structured extras (team size, preferred date…) */
  meta?: Record<string, string>;
};

export async function submitContact(payload: ContactPayload): Promise<{ ok: boolean; message: string }> {
  if (!API_URL) {
    // No backend yet — simulate success.
    await new Promise((r) => setTimeout(r, 500));
    return { ok: true, message: "Thanks! We'll get back to you shortly." };
  }

  try {
    const res = await fetch(`${API_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return { ok: true, message: "Thanks! We'll get back to you shortly." };
  } catch {
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
