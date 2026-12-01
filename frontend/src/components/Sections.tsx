import Link from "next/link";
import { resources, roles, stats, why } from "@/lib/site";
import { ArrowIcon, Button, Container, SectionHeading } from "./ui";

export function Stats() {
  return (
    <section className="bg-brand-deep py-20 text-white">
      <Container>
        <h2 className="mx-auto max-w-2xl text-center text-3xl font-bold sm:text-4xl">{stats.title}</h2>
        <dl className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-5">
          {stats.items.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block bg-[linear-gradient(90deg,#c08bff,#ff9a4d)] bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
                  {s.value}
                </span>
                <span className="mt-2 block text-sm text-white/70">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function Roles() {
  return (
    <section id="roles" className="scroll-mt-24 bg-brand-gradient py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={roles.eyebrow} title={roles.title} light />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roles.items.map((r) => (
            <article key={r.title} className="flex flex-col rounded-3xl bg-white p-7 shadow-xl">
              <h3 className="text-xl font-bold">{r.title}</h3>
              <p className="mt-3 flex-1 text-muted">{r.text}</p>
              <Link href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-violet">
                Learn more <ArrowIcon />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Why() {
  return (
    <section id="why" className="scroll-mt-24 bg-soft py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={why.eyebrow} title={why.title} />
        <div className="grid gap-6 md:grid-cols-2">
          {why.items.map((w, i) => (
            <article
              key={w.title}
              className={`group rounded-3xl border border-line bg-white p-8 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(91,31,168,0.45)] ${
                i === 0 || i === 3 ? "md:min-h-64" : ""
              }`}
            >
              <span className="inline-block rounded-full bg-brand-violet/10 px-3 py-1 text-xs font-semibold text-brand-violet">
                ✓ {w.pill}
              </span>
              <h3 className="mt-5 text-2xl font-bold">{w.title}</h3>
              <p className="mt-3 text-muted">{w.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Resources() {
  return (
    <section id="resources" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading title={resources.title} subtitle={resources.subtitle} />
        <div className="grid gap-6 md:grid-cols-3">
          {resources.items.map((r, i) => (
            <article key={r.title} className="overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl">
              <div
                className={`h-40 ${
                  ["bg-mark-gradient", "bg-[linear-gradient(135deg,#0a4bb5,#5b1fa8)]", "bg-[linear-gradient(135deg,#6d0f87,#ff7a1a)]"][i % 3]
                }`}
              />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-violet">{r.type}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{r.title}</h3>
                <Link href={r.href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-violet">
                  Learn more <ArrowIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">Turn chaos into complete control</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">
            See how Zinopha can simplify your operations in a free 30-minute walkthrough.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#contact" variant="white">Talk to an expert</Button>
            <Link href="#resources" className="inline-flex items-center justify-center rounded-full border-2 border-white/60 px-6 py-3 text-sm font-semibold transition hover:bg-white/10">
              Browse resources
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
