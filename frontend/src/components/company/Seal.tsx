import { Glyph } from "./ui";

/** Round seal with a dashed inner ring — matches the Company mega menu. */
export default function Seal({ icon, color, size = "md" }: { icon: string; color: string; size?: "md" | "lg" }) {
  const outer = size === "lg" ? "h-24 w-24" : "h-14 w-14";
  const inner = size === "lg" ? "h-14 w-14" : "h-8 w-8";
  const glyph = size === "lg" ? "h-7 w-7" : "h-4 w-4";
  return (
    <span className={`relative grid ${outer} shrink-0 place-items-center rounded-full bg-white shadow-[0_6px_16px_-8px_rgba(29,21,48,0.45)] ring-1 ring-line`}>
      <span className="absolute inset-1.5 rounded-full border border-dashed" style={{ borderColor: `${color}66` }} />
      <span className={`grid ${inner} place-items-center rounded-full text-white`} style={{ background: color }}>
        <Glyph name={icon} className={glyph} strokeWidth={2} />
      </span>
    </span>
  );
}
