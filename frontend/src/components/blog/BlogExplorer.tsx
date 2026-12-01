"use client";

import { useState } from "react";
import type { BlogCategory, PostCard as Post } from "@/lib/blog";
import PostCard from "./PostCard";

/** Searchable, filterable grid of posts. */
export default function BlogExplorer({ posts, categories: blogCategories }: { posts: Post[]; categories: BlogCategory[] }) {
  const catOf = (slug: string) => blogCategories.find((c) => c.slug === slug) ?? { ...{ color: "#5b1fa8", icon: "news", slug: "", title: "", text: "", intro: "" }, slug, title: slug };
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const shown = posts.filter((p) => (cat === "all" || p.category === cat) && (!query || `${p.title} ${p.excerpt}`.toLowerCase().includes(query)));

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {[{ slug: "all", title: "All topics" }, ...blogCategories].map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={cat === c.slug}
              onClick={() => setCat(c.slug)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c.slug ? "bg-brand-gradient text-white shadow-[0_10px_24px_-12px_rgba(74,35,176,0.8)]" : "bg-soft text-ink hover:bg-[#ece5f8]"}`}
            >
              {c.title}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search articles</span>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles"
            className="w-full rounded-full bg-soft py-2.5 pl-11 pr-4 text-sm text-ink outline-none ring-1 ring-transparent transition placeholder:text-muted focus:bg-white focus:ring-brand-violet"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">{shown.length} {shown.length === 1 ? "article" : "articles"}</p>
      {shown.length ? (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.href} className="cc-card-in">
              <PostCard p={p} cat={catOf(p.category)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-[24px] bg-soft p-10 text-center">
          <p className="text-lg font-semibold text-ink">No articles found</p>
          <p className="mt-1 text-muted">Try a different topic or search term.</p>
        </div>
      )}
    </div>
  );
}
