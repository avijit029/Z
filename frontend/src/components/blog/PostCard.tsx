import Link from "next/link";
import { blogCategoryBySlug, type PostCard as Post } from "@/lib/blog";
import { Arrow, formatDate } from "../company/ui";
import Cover from "./Cover";

export default function PostCard({ p }: { p: Post }) {
  const c = blogCategoryBySlug(p.category)!;
  return (
    <Link href={p.href} className="group flex h-full flex-col overflow-hidden rounded-[26px] bg-white ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(29,21,48,0.5)]">
      <Cover category={p.category} title={p.title} className="h-44 transition duration-500 group-hover:saturate-150" />
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-[13px]">
          <span className="font-semibold" style={{ color: c.color }}>{c.title}</span>
          <span className="text-muted">·</span>
          <span className="text-muted">{p.minutes} min read</span>
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-ink transition group-hover:text-brand-blue">{p.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-[14px] leading-relaxed text-muted">{p.excerpt}</p>
        <p className="mt-5 flex items-center justify-between text-[13px] text-muted">
          <time dateTime={p.date}>{formatDate(p.date)}</time>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-soft text-brand-violet transition group-hover:bg-brand-gradient group-hover:text-white">
            <Arrow className="h-3.5 w-3.5" />
          </span>
        </p>
      </div>
    </Link>
  );
}
