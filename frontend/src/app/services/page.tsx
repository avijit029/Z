import type { Metadata } from "next";
import CollectionIndex from "@/components/services/CollectionIndex";
import { serviceCollection } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Mobile, web and custom software development, UI/UX design, QA, DevOps, consulting and dedicated teams from Zinopha.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndex() {
  return (
    <CollectionIndex
      c={serviceCollection}
      title={<>Everything you need to <span className="text-gradient">design, build and scale</span> your product</>}
      text="Mobile and web development, design, quality assurance, DevOps and expert teams — pick one service or let us handle the whole journey."
    />
  );
}
