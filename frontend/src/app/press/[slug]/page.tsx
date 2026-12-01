import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Seal from "@/components/company/Seal";
import { Arrow, Check, Container, PageShell, formatDate } from "@/components/company/ui";
import { getContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getContent()).pressReleases.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pressReleases, site: siteConfig } = await getContent();
  const slug = (await params).slug;
  const p = pressReleases.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.lead,
    alternates: { canonical: `/press/${p.slug}` },
    openGraph: { title: `${p.title} | ${siteConfig.name}`, description: p.lead, type: "article", publishedTime: p.date },
  };
}

export default async function PressReleasePage({ params }: Props) {
  const { pressReleases, pressKit, site: siteConfig } = await getContent();
  const slug = (await params).slug;
  const p = pressReleases.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = pressReleases.filter((x) => x.slug !== p.slug);

  return (
    <PageShell
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: p.title,
        description: p.lead,
        datePublished: p.date,
        publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        url: `${siteConfig.url}/press/${p.slug}`,
      }}
    >
      <section className="px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="relative overflow-hidden rounded-[28px] text-white sm:rounded-[40px]" style={{ background: `linear-gradient(120deg, ${p.color} 0%, #5b1fa8 55%, #1a0b3a 100%)` }}>
          <div aria-hidden="true" className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
          <div className="relative mx-auto max-w-[960px] px-5 py-12 sm:px-10 sm:py-16">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70 sm:text-[15px]">
              <Link href="/" className="hover:text-white">Zinopha</Link> <span aria-hidden="true">→</span>{" "}
              <Link href="/press" className="hover:text-white">Media &amp; Press</Link> <span aria-hidden="true">→</span>{" "}
              <span className="text-white">{p.title}</span>
            </nav>
            <div className="mt-8 flex items-center gap-5">
              <Seal icon={p.icon} color={p.color} />
              <p className="text-sm">
                <span className="block font-semibold uppercase tracking-[0.12em] text-white/80">{p.category}</span>
                <time dateTime={p.date} className="text-white/70">{formatDate(p.date)}</time>
              </p>
            </div>
            <h1 className="mt-6 text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[3.4rem]">{p.title}</h1>
            <p className="mt-3 text-xl text-white/80">{p.text}</p>
          </div>
        </div>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[1fr_300px]">
          <article>
            <p className="text-xl font-medium leading-relaxed text-ink">
              <span className="font-semibold text-brand-violet">{siteConfig.address} — {formatDate(p.date)}.</span> {p.lead}
            </p>
            {p.body.map((para) => (
              <p key={para} className="mt-5 text-[17px] leading-relaxed text-ink/80">{para}</p>
            ))}
            <figure className="my-10 rounded-[26px] bg-soft p-8">
              <span className="text-gradient text-6xl font-bold leading-none">“</span>
              <blockquote className="mt-1 text-xl font-semibold leading-snug text-ink sm:text-2xl">{p.quote.text}</blockquote>
              <figcaption className="mt-4 text-[15px] text-muted">— {p.quote.by}</figcaption>
            </figure>
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-violet">About Zinopha</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{pressKit.boilerplate}</p>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[24px] p-6 ring-1 ring-line">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-violet">Highlights</p>
              <ul className="mt-4 space-y-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] text-ink">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white" style={{ background: p.color }}>
                      <Check className="h-3 w-3" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] bg-[#120b22] p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/60">Media contact</p>
              <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Press: ${p.title}`)}`} className="mt-2 block font-semibold hover:underline">{siteConfig.email}</a>
              <Link href="/press#press-kit" className="mt-4 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
                Download press kit <Arrow className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-16 max-w-[1100px]">
          <h2 className="text-2xl font-semibold text-ink">More from the newsroom</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/press/${o.slug}`} className="group flex h-full flex-col rounded-[24px] bg-soft p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_30px_60px_-34px_rgba(29,21,48,0.45)] hover:ring-1 hover:ring-line">
                  <Seal icon={o.icon} color={o.color} />
                  <time dateTime={o.date} className="mt-5 text-sm text-muted">{formatDate(o.date)}</time>
                  <span className="mt-1 text-lg font-semibold text-ink group-hover:text-brand-blue">{o.title}</span>
                  <span className="mt-1 text-[14px] text-muted">{o.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </PageShell>
  );
}
