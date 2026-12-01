"use client";

import { useState } from "react";
import { submitContact } from "@/lib/api";
import { useShared } from "@/lib/content/client";
import { CheckIcon, Container } from "./ui";

export default function Contact() {
  const siteConfig = useShared().site;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    const res = await submitContact({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    setStatus(res.ok ? "done" : "error");
    setMessage(res.message);
    if (res.ok) form.reset();
  }

  const input =
    "w-full rounded-xl border border-line bg-soft px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-purple focus:bg-white focus:ring-2 focus:ring-brand-purple/20";

  return (
    <section id="contact" className="scroll-mt-24 bg-soft py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            Book your <span className="text-gradient">free demo</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Tell us a little about your team and we&apos;ll show you how Zinopha fits your workflow.
          </p>
          <ul className="mt-8 space-y-4">
            {["Personalised 30-minute walkthrough", "Answers from a product expert", "No commitment required"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-mark-gradient text-white">
                  <CheckIcon className="h-4 w-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-1 text-sm text-muted">
            <p>
              Email: <a href={`mailto:${siteConfig.email}`} className="font-semibold text-brand-violet">{siteConfig.email}</a>
            </p>
            <p>Phone: {siteConfig.phone}</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(91,31,168,0.35)] sm:p-10">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium">
              Full name
              <input name="name" required autoComplete="name" className={input} />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Work email
              <input name="email" type="email" required autoComplete="email" className={input} />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            Company
            <input name="company" autoComplete="organization" className={input} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            How can we help?
            <textarea name="message" required rows={4} className={`${input} resize-y`} />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 rounded-full bg-brand-gradient px-6 py-3.5 font-semibold text-white shadow-[0_10px_24px_-10px_rgba(91,31,168,0.65)] transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Request my demo"}
          </button>
          <p role="status" className={`min-h-5 text-sm font-medium ${status === "error" ? "text-red-600" : "text-brand-violet"}`}>
            {status === "done" || status === "error" ? message : ""}
          </p>
        </form>
      </Container>
    </section>
  );
}
