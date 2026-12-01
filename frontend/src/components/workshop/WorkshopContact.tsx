"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { submitContact } from "@/lib/api";
import { useShared } from "@/lib/content/client";
import type { WorkshopContent } from "@/lib/workshop";

function Testimonials() {
  const { testimonials } = useShared();
  const [i, setI] = useState(0);
  const count = testimonials.length;
  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(() => setI((x) => (x + 1) % count), 6000);
    return () => clearInterval(id);
  }, [count]);
  const t = testimonials[i % Math.max(count, 1)];
  if (!t) return null;

  return (
    <div className="flex h-full flex-col p-7 sm:p-10">
      <div key={i} className="cc-card-in flex-1" aria-live="polite">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 text-xl font-bold ring-1 ring-white/25">
            {t.name.split(" ").map((n) => n[0]).join("")}
          </span>
          <span>
            <span className="block text-lg font-semibold">{t.name}</span>
            <span className="block text-sm text-white/75">
              {t.role}, {t.company}
            </span>
          </span>
        </div>
        <blockquote className="mt-6 text-lg font-semibold leading-snug sm:text-xl">“{t.quote}”</blockquote>
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((x, k) => (
          <button
            key={x.name}
            type="button"
            aria-label={`Show testimonial ${k + 1}`}
            aria-current={k === i}
            onClick={() => setI(k)}
            className={`h-2.5 rounded-[3px] transition-all ${k === i ? "w-6 bg-white" : "w-2.5 bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function WorkshopContact({ w }: { w: Pick<WorkshopContent, "contact" | "seo"> }) {
  const c = w.contact;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    const nda = data.get("nda") ? "\n\n[Requested an NDA]" : "";
    const res = await submitContact({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: `${String(data.get("message") ?? "")}${nda}`,
      kind: w.seo.title === "Partner application" ? "partner" : "contact",
      meta: { Page: w.seo.title },
    });
    setStatus(res.ok ? "done" : "error");
    setMessage(res.message);
    if (res.ok) form.reset();
  }

  const field =
    "w-full border-0 border-b-2 border-white/35 bg-transparent px-0 pb-3 pt-1 text-base text-white outline-none transition placeholder:text-white/55 focus:border-white";

  return (
    <section id="workshop-contact" className="relative scroll-mt-24 pt-2">
      {/* dark band behind the lower half, like the reference */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-1/2 bg-[#120b22]" />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-12 sm:px-8">
        <div className="grid overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0a4bb5_0%,#3a2bc4_55%,#5b1fa8_100%)] text-white shadow-[0_40px_80px_-40px_rgba(10,75,181,0.8)] sm:rounded-[40px] lg:grid-cols-[1.35fr_1fr]">
          <form onSubmit={onSubmit} className="p-7 sm:p-10 xl:p-12">
            <h2 className="text-3xl font-semibold leading-tight sm:text-[2.5rem]">{c.title}</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
              <label className="block">
                <span className="sr-only">Full name</span>
                <input name="name" required autoComplete="name" placeholder="Full name" className={field} />
              </label>
              <label className="block">
                <span className="sr-only">Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
              </label>
            </div>
            <label className="mt-8 block">
              <span className="sr-only">About your project</span>
              <textarea name="message" required rows={2} placeholder="About your project" className={`${field} resize-none`} />
            </label>
            <label className="mt-5 inline-flex cursor-pointer items-center gap-3 text-[15px]">
              <input type="checkbox" name="nda" className="h-5 w-5 rounded border-0 accent-white" />
              {c.nda}
            </label>

            <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-sm leading-relaxed text-white/80">
                {c.privacy}{" "}
                <Link href={c.privacyLink.href} className="underline underline-offset-2">
                  {c.privacyLink.label}
                </Link>
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="shrink-0 whitespace-nowrap rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-brand-blue transition hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : c.button}
              </button>
            </div>
            <p role="status" className={`mt-4 min-h-5 text-sm font-medium ${status === "error" ? "text-[#ffc4c4]" : "text-[#b8f5d3]"}`}>
              {status === "done" || status === "error" ? message : ""}
            </p>
          </form>

          <div className="bg-black/15">
            <Testimonials />
          </div>
        </div>
      </div>
    </section>
  );
}
