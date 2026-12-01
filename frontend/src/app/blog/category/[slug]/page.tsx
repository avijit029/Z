import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/blog/PostCard";
import { Container, CtaBand, Glyph, PageHero, PageShell } from "@/components/company/ui";
import { getContent } from "@/lib/content";
import { postsInOf } from "@/lib/content/helpers";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getContent()).blogCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const c = (await getContent()).blogCategories.find((x) => x.slug === slug);
  return c ? { title: `${c.title} — Blog`, description: c.intro, alternates: { canonical: `/blog/category/${c.slug}` } } : {};
}

export default async function BlogCategoryPage({ params }: Props) {
  const slug = (await params).slug;
  const content = await getContent();
  const c = content.blogCategories.find((x) => x.slug === slug);
  if (!c) notFound();
  const posts = postsInOf(content, c.slug);
  const others = content.blogCategories.filter((x) => x.slug !== c.slug);

  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Zinopha", href: "/" }, { label: "Blog", href: "/blog" }, { label: c.title }]}
        eyebrow={{ icon: c.icon, label: `${posts.length} ${posts.length === 1 ? "article" : "articles"}` }}
        title={c.title}
        subtitle={c.intro}
        gradient={`linear-gradient(110deg, ${c.color}14 0%, ${c.color}38 35%, #e6dcff 70%, #ffeadc 100%)`}
        aside={
          <div className="relative mx-auto grid aspect-square w-full max-w-[300px] place-items-center">
            <span className="absolute inset-0 rounded-full border border-dashed" style={{ borderColor: `${c.color}55` }} />
            <span className="absolute inset-[14%] rounded-full border border-dashed" style={{ borderColor: `${c.color}40` }} />
            <span className="animate-float grid h-32 w-32 place-items-center rounded-[36px] text-white shadow-[0_40px_80px_-30px_rgba(29,21,48,0.7)]" style={{ background: `linear-gradient(135deg, ${c.color}, #5b1fa8)` }}>
              <Glyph name={c.icon} className="h-14 w-14" strokeWidth={1.6} />
            </span>
          </div>
        }
      />

      <Container className="py-16 sm:py-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.href}>
              <PostCard p={p} cat={c} />
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-2xl font-semibold text-ink">More topics</h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/blog/category/${o.slug}`} className="inline-flex items-center gap-2.5 rounded-full bg-soft py-2 pl-2 pr-5 text-[15px] font-semibold text-ink transition hover:bg-white hover:shadow-[0_14px_30px_-20px_rgba(29,21,48,0.5)] hover:ring-1 hover:ring-line">
                <span className="grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: o.color }}>
                  <Glyph name={o.icon} className="h-4 w-4" strokeWidth={2} />
                </span>
                {o.title}
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <CtaBand
        title="Have a project in mind?"
        text="Turn ideas from the blog into a plan — talk to the team that wrote them."
        primary={{ label: "Book a free consultation", href: "#contact" }}
        secondary={{ label: "All articles", href: "/blog" }}
      />
    </PageShell>
  );
}
