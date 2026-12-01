"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const res = await fetch("/api/cms-auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: data.get("email"), password: data.get("password") }),
    });
    const body = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(typeof body.detail === "string" ? body.detail : "Sign-in failed");
    router.replace(next && next.startsWith("/admin") ? next : "/admin");
  }

  const field = "w-full rounded-xl bg-soft px-4 py-3 text-[15px] text-ink outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-2 focus:ring-brand-violet";

  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-sm rounded-[28px] bg-white p-8 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)]">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-soft ring-1 ring-line">
        <Image src="/brand/zinopha-mark.png" alt="" width={30} height={30} />
      </span>
      <h1 className="mt-6 text-2xl font-semibold text-ink">Sign in to Zinopha CMS</h1>
      <p className="mt-1 text-sm text-muted">Manage every page of the website.</p>
      <div className="mt-6 space-y-3">
        <label className="block">
          <span className="mb-1 block text-[13px] font-semibold text-ink">Email</span>
          <input name="email" type="email" required autoComplete="username" className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block text-[13px] font-semibold text-ink">Password</span>
          <input name="password" type="password" required autoComplete="current-password" className={field} />
        </label>
      </div>
      {error && <p role="alert" className="mt-4 rounded-xl bg-[#fdecea] px-4 py-3 text-sm text-[#b42318]">{error}</p>}
      <button disabled={busy} className="mt-6 w-full rounded-xl bg-cta-gradient py-3 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(74,35,176,0.9)] transition hover:brightness-110 disabled:opacity-70">
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
