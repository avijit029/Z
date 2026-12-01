import Link from "next/link";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonProps = {
  href: string;
  variant?: "primary" | "outline" | "white";
  shape?: "pill" | "rounded";
  className?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "primary", shape = "pill", className = "", children }: ButtonProps) {
  const styles = {
    primary:
      "bg-cta-gradient text-white shadow-[0_10px_24px_-12px_rgba(74,35,176,0.7)] hover:shadow-[0_14px_30px_-12px_rgba(74,35,176,0.8)]",
    outline: "border-2 border-brand-violet bg-white text-brand-violet hover:bg-soft",
    white: "bg-white text-brand-violet hover:bg-soft",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 ${shape === "pill" ? "rounded-full" : "rounded-xl"} px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block rounded-full border border-line bg-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-violet ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && (
        <Eyebrow className={light ? "border-white/20 bg-white/10 text-white" : ""}>{eyebrow}</Eyebrow>
      )}
      <h2 className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {subtitle && <p className={`mt-4 text-lg ${light ? "text-white/80" : "text-muted"}`}>{subtitle}</p>}
    </div>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`h-5 w-5 shrink-0 ${className}`}>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={`h-4 w-4 ${className}`}>
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
