import type { Metadata } from "next";
import CollectionIndex from "@/components/services/CollectionIndex";
import { getContent } from "@/lib/content";
import { collectionsOf } from "@/lib/content/helpers";

export const metadata: Metadata = {
  title: "Services",
  description: "Mobile, web and custom software development, UI/UX design, QA, DevOps, consulting and dedicated teams from Zinopha.",
  alternates: { canonical: "/services" },
};

export default async function ServicesIndex() {
  const c = collectionsOf(await getContent()).services;
  return (
    <CollectionIndex
      c={c}
      title={<>Everything you need to <span className="text-gradient">design, build and scale</span> your product</>}
      text="Mobile and web development, design, quality assurance, DevOps and expert teams — pick one service or let us handle the whole journey."
    />
  );
}
