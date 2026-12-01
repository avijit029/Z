"use client";

import { useState } from "react";
import type { Content } from "@/lib/content";
import { Arrow, Glyph } from "./ui";

export default function RolesBoard({ roles: allRoles, email: careersEmail }: { roles: Content["jobs"]; email: string }) {
  const careers = { roles: allRoles };
  const depts = ["All", ...Array.from(new Set(careers.roles.map((r) => r.dept)))];
  const [dept, setDept] = useState("All");
  const roles = careers.roles.filter((r) => dept === "All" || r.dept === dept);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter roles by team">
        {depts.map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={dept === d}
            onClick={() => setDept(d)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${dept === d ? "bg-brand-gradient text-white shadow-[0_10px_24px_-12px_rgba(74,35,176,0.8)]" : "bg-soft text-ink hover:bg-[#ece5f8]"}`}
          >
            {d}
            <span className={`ml-2 rounded-full px-1.5 text-[11px] ${dept === d ? "bg-white/25" : "bg-white text-muted"}`}>
              {d === "All" ? careers.roles.length : careers.roles.filter((r) => r.dept === d).length}
            </span>
          </button>
        ))}
      </div>

      <ul className="mt-8 space-y-3">
        {roles.map((r) => (
          <li key={r.title} className="cc-card-in">
            <a
              href={`mailto:${careersEmail}?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
              className="group grid items-center gap-4 rounded-[24px] bg-soft p-6 ring-1 ring-transparent transition duration-300 hover:bg-white hover:shadow-[0_24px_48px_-30px_rgba(29,21,48,0.45)] hover:ring-line md:grid-cols-[1fr_auto_auto]"
            >
              <span>
                <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-brand-violet">{r.dept}</span>
                <span className="mt-1 block text-xl font-semibold text-ink transition group-hover:text-brand-blue">{r.title}</span>
                <span className="mt-1 block text-[15px] text-muted">{r.text}</span>
              </span>
              <span className="flex flex-wrap gap-2 text-[13px] font-medium text-ink">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-line">
                  <Glyph name="map" className="h-3.5 w-3.5 text-brand-violet" strokeWidth={2} /> {r.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-line">
                  <Glyph name="calendar" className="h-3.5 w-3.5 text-brand-violet" strokeWidth={2} /> {r.type}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 justify-self-start rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-violet ring-1 ring-line transition group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent md:justify-self-end">
                Apply <Arrow className="h-4 w-4" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
