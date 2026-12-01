import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cover from "@/components/blog/Cover";
import PostCard from "@/components/blog/PostCard";
import { Arrow, Check, Container, PageShell, formatDate } from "@/components/company/ui";
import { getContent } from "@/lib/content";
import { allPostsOf, categoryOf, postsInOf } from "@/lib/content/helpers";

type Props = { params: Promise<{ slug: string }> };

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function generateStaticParams() {
  return (await getContent()).articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const a = (await getContent()).articles.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: { title: a.title, description: a.excerpt, type: "article", publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: Props) {
  const slug = (await params).slug;
  const content = await getContent();
  const siteConfig = content.site;
  const a = content.articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const c = categoryOf(content, a.category);
  const allPosts = allPostsOf(content);
  const postsIn = (s: string) => postsInOf(content, s);
  const url = `${siteConfig.url}/blog/${a.slug}`;
  const related = [...postsIn(a.category), ...allPosts].filter((p, i, arr) => p.href !== `/blog/${a.slug}` && arr.findIndex((x) => x.href === p.href) === i).slice(0, 3);

  return (
    <PageShell
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: a.title,
        description: a.excerpt,
        datePublished: a.date,
        author: { "@type": "Organization", name: `${siteConfig.name} Editorial Team` },
        publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        mainEntityOfPage: url,
      }}
    >
      {/* header */}
      <section className="px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px]">
          <div className="absolute inset-0">
            <Cover cat={c} title={a.title} big className="h-full w-full" />
          </div>
          <div className="relative mx-auto max-w-[900px] px-5 py-14 text-white sm:px-10 sm:py-20">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70 sm:text-[15px]">
              <Link href="/blog" className="hover:text-white">Blog</Link> <span aria-hidden="true">→</span>{" "}
              <Link href={`/blog/category/${c.slug}`} className="hover:text-white">{c.title}</Link>
            </nav>
            <h1 className="mt-6 text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[3.2rem]">{a.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/80">{a.excerpt}</p>
            <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
              <span className="inline-flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[11px] font-bold text-brand-violet">Z</span>
                Zinopha Editorial Team
              </span>
              <time dateTime={a.date}>{formatDate(a.date)}</time>
              <span>{a.minutes} min read</span>
            </p>
          </div>
        </div>
      </section>

      <Container className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[1fr_280px]">
          <article className="min-w-0">
            {/* takeaways */}
            <div className="rounded-[24px] p-6 sm:p-8" style={{ background: `${c.color}0f` }}>
              <p className="text-sm font-semibold uppercase tracking-[0.12em]" style={{ color: c.color }}>Key takeaways</p>
              <ul className="mt-4 space-y-3">
                {a.takeaways.map((t) => (
                  <li key={t} className="flex gap-3 text-[16px] font-medium text-ink">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white" style={{ background: c.color }}>
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {a.sections.map((s, i) => (
              <section key={s.heading} id={anchor(s.heading)} className="scroll-mt-28">
                <h2 className="mt-12 text-2xl font-semibold text-ink sm:text-[1.9rem]">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-[17px] leading-[1.8] text-ink/80">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3 text-[17px] leading-relaxed text-ink/80">
                        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: c.color }} />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
                {/* mid-article CTA */}
                {i === Math.floor(a.sections.length / 2) - 1 && (
                  <aside className="my-10 flex flex-col gap-4 rounded-[24px] bg-[#120b22] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <p className="max-w-md text-lg font-semibold">{a.cta.text}</p>
                    <Link href={a.cta.href} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-violet transition hover:-translate-y-0.5">
                      {a.cta.label} <Arrow className="h-4 w-4" />
                    </Link>
                  </aside>
                )}
              </section>
            ))}

            {/* share */}
            <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <span className="text-sm font-semibold text-ink">Share this article</span>
              <a className="rounded-full bg-soft px-4 py-2 text-sm font-semibold text-ink transition hover:bg-[#ece5f8]" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="rounded-full bg-soft px-4 py-2 text-sm font-semibold text-ink transition hover:bg-[#ece5f8]" href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(a.title)}`} target="_blank" rel="noopener noreferrer">X</a>
              <a className="rounded-full bg-soft px-4 py-2 text-sm font-semibold text-ink transition hover:bg-[#ece5f8]" href={`mailto:?subject=${encodeURIComponent(a.title)}&body=${encodeURIComponent(url)}`}>Email</a>
            </div>
          </article>

          {/* sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="On this page" className="rounded-[24px] p-6 ring-1 ring-line">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-violet">On this page</p>
              <ol className="mt-4 space-y-2.5">
                {a.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#${anchor(s.heading)}`} className="flex gap-3 text-[14px] leading-snug text-muted transition hover:text-brand-violet">
                      <span className="font-semibold" style={{ color: c.color }}>{String(i + 1).padStart(2, "0")}</span>
                      {s.heading.replace(/^\d+\.\s*/, "")}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="rounded-[24px] p-6 text-white" style={{ background: `linear-gradient(140deg, ${c.color}, #5b1fa8)` }}>
              <p className="text-lg font-semibold">Need help with this?</p>
              <p className="mt-2 text-sm text-white/80">{a.cta.text}</p>
              <Link href={a.cta.href} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-violet">
                {a.cta.label} <Arrow className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-16 max-w-[1120px]">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">Keep reading</h2>
            <Link href={`/blog/category/${c.slug}`} className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand-violet hover:underline">
              More in {c.title} <Arrow className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.href}>
                <PostCard p={p} cat={categoryOf(content, p.category)} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </PageShell>
  );
}
