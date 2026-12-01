import type { Metadata } from "next";
import Link from "next/link";
import BlogExplorer from "@/components/blog/BlogExplorer";
import Cover from "@/components/blog/Cover";
import { Arrow, Container, CtaBand, Glyph, Heading, PageHero, PageShell, formatDate } from "@/components/company/ui";
import { getContent } from "@/lib/content";
import { allPostsOf, categoryOf, postsInOf } from "@/lib/content/helpers";

export const metadata: Metadata = {
  title: "Blog",
  description: "Client guides, how-tos, industry insights and Zinopha news — practical advice on software, automation and digital transformation.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const content = await getContent();
  const blogCategories = content.blogCategories;
  const allPosts = allPostsOf(content);
  const postsIn = (slug: string) => postsInOf(content, slug);
  const featured = allPosts.find((p) => p.category !== "zinopha-news") ?? allPosts[0];
  const fc = categoryOf(content, featured?.category ?? "");
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Zinopha", href: "/" }, { label: "Blog" }]}
        eyebrow={{ icon: "book", label: "Zinopha Blog" }}
        title={
          <>
            Ideas to <span className="text-gradient">build, automate and grow</span>
          </>
        }
        subtitle="Practical guides, step-by-step how-tos and industry insights from the people who design and build software every day."
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {blogCategories.map((c) => (
            <li key={c.slug}>
              <Link href={`/blog/category/${c.slug}`} className="inline-flex items-center gap-2 rounded-full bg-white/70 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-ink ring-1 ring-white backdrop-blur transition hover:bg-white">
                <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: c.color }}>
                  <Glyph name={c.icon} className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* featured */}
      <Container className="pt-16 sm:pt-20">
        <Link href={featured.href} className="group grid overflow-hidden rounded-[32px] ring-1 ring-line transition hover:shadow-[0_40px_80px_-40px_rgba(29,21,48,0.5)] lg:grid-cols-[1.2fr_1fr]">
          <Cover cat={fc} title={featured.title} big className="min-h-[280px]" />
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-brand-gradient px-3 py-1 font-semibold text-white">Featured</span>
              <span className="font-semibold" style={{ color: fc.color }}>{fc.title}</span>
              <span className="text-muted">{featured.minutes} min read</span>
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-ink transition group-hover:text-brand-blue sm:text-[2.4rem]">{featured.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{featured.excerpt}</p>
            <p className="mt-6 flex items-center justify-between">
              <time dateTime={featured.date} className="text-sm text-muted">{formatDate(featured.date)}</time>
              <span className="inline-flex items-center gap-2 font-semibold text-brand-violet">
                Read article <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </p>
          </div>
        </Link>
      </Container>

      {/* topics */}
      <Container className="pt-16 sm:pt-20">
        <Heading eyebrow="Topics" title="Explore by topic" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {blogCategories.map((c) => (
            <li key={c.slug}>
              <Link href={`/blog/category/${c.slug}`} className="group relative flex h-full items-start gap-4 overflow-hidden rounded-[24px] bg-soft p-6 transition hover:bg-white hover:shadow-[0_24px_48px_-30px_rgba(29,21,48,0.45)] hover:ring-1 hover:ring-line">
                <span aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition group-hover:opacity-30" style={{ background: c.color }} />
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white transition group-hover:scale-110" style={{ background: c.color }}>
                  <Glyph name={c.icon} className="h-6 w-6" strokeWidth={2} />
                </span>
                <span className="relative flex-1">
                  <span className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-ink">{c.title}</span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold text-muted ring-1 ring-line">{postsIn(c.slug).length}</span>
                  </span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-muted">{c.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {/* all posts */}
      <Container className="py-16 sm:py-20">
        <Heading eyebrow="Latest" title="All articles" />
        <div className="mt-10">
          <BlogExplorer posts={allPosts} categories={blogCategories} />
        </div>
      </Container>

      <CtaBand
        title="Get the best of the blog in your inbox"
        text="Join Zinopha Masterminds for new guides, podcast episodes and live sessions — no spam, unsubscribe anytime."
        primary={{ label: "Join the community", href: "#contact" }}
        secondary={{ label: "Latest news", href: "/blog/category/zinopha-news" }}
      />
    </PageShell>
  );
}
