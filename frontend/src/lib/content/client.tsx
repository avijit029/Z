"use client";

/**
 * The small slice of content that client components (header, footer, popups) need on every page.
 * Page-specific client components receive their content as props instead, to keep pages light.
 */
import { createContext, useContext } from "react";
import type { Content } from "./defaults";

export type SharedContent = Pick<Content, "site" | "navigation" | "footer"> & { testimonials: Content["home"]["testimonials"] };

const Ctx = createContext<SharedContent | null>(null);

export function ContentProvider({ value, children }: { value: SharedContent; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShared(): SharedContent {
  const v = useContext(Ctx);
  if (!v) throw new Error("useShared() must be used inside <ContentProvider>");
  return v;
}
