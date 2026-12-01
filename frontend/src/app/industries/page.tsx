import type { Metadata } from "next";
import CollectionIndex from "@/components/services/CollectionIndex";
import { industryCollection } from "@/lib/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "Software for healthcare, logistics, fintech, retail, travel, media, social and education — built by teams who know your industry.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesIndex() {
  return (
    <CollectionIndex
      c={industryCollection}
      title={<>Software built for <span className="text-gradient">the way your industry works</span></>}
      text="From hospitals and warehouses to banks, stores and classrooms — we combine domain knowledge with engineering to solve the problems that matter in your sector."
    />
  );
}
