import type { Metadata } from "next";
import CollectionIndex from "@/components/services/CollectionIndex";
import { expertiseCollection } from "@/lib/expertise";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Business digitalization, startup development and vetted tech experts for hire — React, .NET, Flutter and Node.js.",
  alternates: { canonical: "/expertise" },
};

export default function ExpertiseIndex() {
  return (
    <CollectionIndex
      c={expertiseCollection}
      title={<>Expertise to <span className="text-gradient">digitalize, launch and grow</span></>}
      text="Modernise how your business runs, take a startup from idea to MVP, or add vetted engineers to your team — with people who have done it many times before."
    />
  );
}
