import { blogCategoryBySlug } from "@/lib/blog";
import { Glyph } from "../company/ui";

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}

/** Generated cover art for a post — category colour, pattern and icon; no images needed. */
export default function Cover({ category, title, className = "", big = false }: { category: string; title: string; className?: string; big?: boolean }) {
  const c = blogCategoryBySlug(category)!;
  const h = hash(title);
  const angle = 110 + (h % 70);
  const shapes = [0, 1, 2].map((i) => ({ x: (h >> (i * 4)) % 80, y: (h >> (i * 5 + 2)) % 70, r: 60 + ((h >> (i * 3)) % 70) }));
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(${angle}deg, ${c.color} 0%, #5b1fa8 60%, #1a0b3a 100%)` }} aria-hidden="true">
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: big ? "22px 22px" : "16px 16px" }} />
      {shapes.map((s, i) => (
        <span key={i} className="absolute rounded-full bg-white/10 blur-xl" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r * (big ? 2 : 1.2), height: s.r * (big ? 2 : 1.2) }} />
      ))}
      <Glyph name={c.icon} className={`absolute text-white/15 ${big ? "-bottom-10 -right-10 h-72 w-72" : "-bottom-6 -right-6 h-36 w-36"}`} strokeWidth={1.2} />
      <span className={`absolute grid place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur ${big ? "left-8 top-8 h-16 w-16" : "left-5 top-5 h-11 w-11"}`}>
        <Glyph name={c.icon} className={big ? "h-8 w-8" : "h-5 w-5"} strokeWidth={1.8} />
      </span>
    </div>
  );
}
