"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { submitContact } from "@/lib/api";
import { icons } from "./icons";

export type QueryMode = "trial" | "demo";

const EVENT = "zinopha:open-query";

/** Open the query popup from anywhere: `openQuery("demo")`. */
export function openQuery(mode: QueryMode) {
  window.dispatchEvent(new CustomEvent<QueryMode>(EVENT, { detail: mode }));
}

const copy: Record<QueryMode, { tab: string; title: string; subtitle: string; button: string; perks: { icon: string; text: string }[]; done: string }> = {
  trial: {
    tab: "Free Trial",
    title: "Start your free trial",
    subtitle: "Tell us a little about your team and we'll set up your Zinopha workspace.",
    button: "Start free trial",
    // PLACEHOLDER — confirm trial terms
    perks: [
      { icon: "rocket", text: "Full platform access during the trial" },
      { icon: "card", text: "No credit card required" },
      { icon: "sparkle", text: "Guided setup — first insights in 30 minutes" },
      { icon: "help", text: "Help from a real person whenever you need it" },
    ],
    done: "Your trial request is in! We'll email your workspace details shortly.",
  },
  demo: {
    tab: "Book a demo",
    title: "Book a personalised demo",
    subtitle: "See Zinopha with your own use cases — a 30-minute call with a product specialist.",
    button: "Request demo",
    perks: [
      { icon: "video", text: "Live walkthrough tailored to your team" },
      { icon: "target", text: "Answers to your specific questions" },
      { icon: "chart", text: "A clear view of ROI for your business" },
      { icon: "calendar", text: "Pick a time that suits you" },
    ],
    done: "Thanks! We'll confirm your demo time by email shortly.",
  },
};

const sizes = ["1–10", "11–50", "51–200", "201–1000", "1000+"];
const interests = ["Zinopha platform", "Custom software", "AI solutions", "Hire developers", "Something else"];
const slots = ["Morning", "Afternoon", "Evening"];

function Glyph({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Chips({ name, options, value, onChange, label }: { name: string; options: string[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[13px] font-semibold text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
            <span className="inline-block rounded-full bg-soft px-3.5 py-1.5 text-[13px] font-medium text-ink ring-1 ring-transparent transition hover:ring-brand-violet/30 peer-checked:bg-brand-gradient peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand-violet">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const field =
  "w-full rounded-xl bg-soft px-4 py-3 text-[15px] text-ink outline-none ring-1 ring-transparent transition placeholder:text-muted focus:bg-white focus:ring-2 focus:ring-brand-violet";

export default function QueryModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<QueryMode>("demo");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [size, setSize] = useState(sizes[1]);
  const [interest, setInterest] = useState(interests[0]);
  const [slot, setSlot] = useState(slots[0]);

  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setMode((e as CustomEvent<QueryMode>).detail ?? "demo");
      setStatus("idle");
      setError("");
      const d = ref.current;
      if (d && !d.open) {
        d.showModal();
        document.documentElement.style.overflow = "hidden";
      }
    };
    const d = ref.current;
    const onClose = () => {
      document.documentElement.style.overflow = "";
    };
    window.addEventListener(EVENT, onOpen);
    d?.addEventListener("close", onClose);
    return () => {
      window.removeEventListener(EVENT, onOpen);
      d?.removeEventListener("close", onClose);
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    setStatus("sending");
    const lines = [
      `[${copy[mode].tab}]`,
      `Team size: ${size}`,
      `Interested in: ${interest}`,
      get("phone") && `Phone: ${get("phone")}`,
      mode === "demo" && get("date") && `Preferred date: ${get("date")} (${slot})`,
      get("message") && `\n${get("message")}`,
    ].filter(Boolean);
    const meta: Record<string, string> = { "Team size": size, Interest: interest };
    if (get("phone")) meta.Phone = get("phone");
    if (mode === "demo" && get("date")) meta["Preferred time"] = `${get("date")} (${slot})`;
    const res = await submitContact({
      name: get("name"),
      email: get("email"),
      company: get("company"),
      message: get("message") || lines.join("\n"),
      kind: mode,
      meta,
    });
    if (res.ok) {
      setStatus("done");
      form.reset();
    } else {
      setStatus("error");
      setError(res.message);
    }
  }

  const c = copy[mode];
  const today = new Date().toISOString().slice(0, 10);

  return (
    <dialog
      ref={ref}
      aria-labelledby="query-title"
      onClick={(e) => {
        // click on the backdrop (the dialog element itself) closes it
        if (e.target === ref.current) close();
      }}
      className="query-dialog m-auto w-[min(960px,calc(100vw-24px))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[#120b22]/60 backdrop:backdrop-blur-sm"
    >
      <div className="grid max-h-[calc(100dvh-24px)] overflow-hidden rounded-[28px] bg-white shadow-[0_60px_120px_-40px_rgba(29,21,48,0.8)] md:grid-cols-[0.85fr_1.15fr]">
        {/* left: pitch */}
        <div className="relative hidden overflow-hidden bg-[linear-gradient(150deg,#0a4bb5_0%,#3a2bc4_50%,#5b1fa8_80%,#6d0f87_100%)] p-8 text-white md:block">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-brand-orange/30 blur-3xl" />
          <div aria-hidden="true" className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
          <div className="relative flex h-full flex-col">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70">{mode === "trial" ? "Free trial" : "Live demo"}</p>
            <p className="mt-3 text-[1.7rem] font-semibold leading-tight">
              {mode === "trial" ? "Run your business from one command center." : "See Zinopha work for your business."}
            </p>
            <ul key={mode} className="mt-8 space-y-4">
              {c.perks.map((p, i) => (
                <li key={p.text} className="cc-card-in flex items-center gap-3" style={{ animationDelay: `${i * 70}ms` }}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25">
                    <Glyph name={p.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[15px] text-white/90">{p.text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                <p className="flex gap-0.5 text-brand-orange" aria-label="Rated 5 out of 5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z" />
                    </svg>
                  ))}
                </p>
                {/* PLACEHOLDER — reuses the homepage sample testimonial */}
                <p className="mt-2 text-[14px] leading-relaxed text-white/85">“Our weekly reporting went from two days to ten minutes.”</p>
                <p className="mt-1 text-[12px] text-white/60">Head of Operations, Northwind</p>
              </div>
            </div>
          </div>
        </div>

        {/* right: form */}
        <div className="relative overflow-y-auto p-6 sm:p-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-soft text-ink transition hover:rotate-90 hover:bg-[#ece5f8]"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>

          {/* mode switch */}
          <div role="tablist" aria-label="Choose request type" className="relative inline-grid grid-cols-2 rounded-full bg-soft p-1">
            <span aria-hidden="true" className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-brand-gradient shadow-[0_8px_20px_-10px_rgba(74,35,176,0.9)] transition-transform duration-300 ${mode === "demo" ? "translate-x-full" : ""}`} />
            {(["trial", "demo"] as QueryMode[]).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => {
                  setMode(m);
                  setStatus("idle");
                }}
                className={`relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition ${mode === m ? "text-white" : "text-ink hover:text-brand-violet"}`}
              >
                {copy[m].tab}
              </button>
            ))}
          </div>

          {status === "done" ? (
            <div className="cc-card-in flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-brand-gradient text-white shadow-[0_20px_40px_-16px_rgba(74,35,176,0.9)]">
                <svg viewBox="0 0 20 20" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M5 10.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h2 id="query-title" className="mt-6 text-2xl font-semibold text-ink">You&apos;re all set</h2>
              <p className="mt-2 max-w-sm text-muted">{c.done}</p>
              <button type="button" onClick={close} className="mt-8 rounded-full bg-cta-gradient px-7 py-3 text-[15px] font-semibold text-white">
                Back to the site
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-6">
              <h2 id="query-title" className="text-2xl font-semibold text-ink sm:text-[1.7rem]">{c.title}</h2>
              <p className="mt-1.5 text-[15px] text-muted">{c.subtitle}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="sr-only">Full name</span>
                  <input name="name" required autoComplete="name" placeholder="Full name*" className={field} />
                </label>
                <label className="block">
                  <span className="sr-only">Work email</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="Work email*" className={field} />
                </label>
                <label className="block">
                  <span className="sr-only">Company</span>
                  <input name="company" required autoComplete="organization" placeholder="Company*" className={field} />
                </label>
                <label className="block">
                  <span className="sr-only">Phone (optional)</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="Phone (optional)" className={field} />
                </label>
              </div>

              <div className="mt-5 space-y-4">
                <Chips name="size" label="Team size" options={sizes} value={size} onChange={setSize} />
                <Chips name="interest" label="I'm interested in" options={interests} value={interest} onChange={setInterest} />
                {mode === "demo" && (
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
                    <label className="block">
                      <span className="mb-2 block text-[13px] font-semibold text-ink">Preferred date</span>
                      <input name="date" type="date" min={today} className={field} />
                    </label>
                    <Chips name="slot" label="Time of day" options={slots} value={slot} onChange={setSlot} />
                  </div>
                )}
                <label className="block">
                  <span className="sr-only">Message</span>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder={mode === "demo" ? "What would you like to see in the demo? (optional)" : "Anything we should know? (optional)"}
                    className={`${field} resize-none`}
                  />
                </label>
              </div>

              {status === "error" && (
                <p role="alert" className="mt-4 rounded-xl bg-[#fde8e8] px-4 py-3 text-sm text-[#b42318]">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] leading-relaxed text-muted">
                  By submitting, you agree to our <a href="#" className="underline hover:text-brand-violet">Privacy Policy</a>.
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-cta-gradient px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(74,35,176,0.9)] transition hover:-translate-y-0.5 disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      {c.button}
                      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
