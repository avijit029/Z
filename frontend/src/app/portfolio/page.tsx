import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AiBanner from "@/components/portfolio/AiBanner";
import PortfolioExplorer from "@/components/portfolio/PortfolioExplorer";
import PortfolioHero from "@/components/portfolio/PortfolioHero";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Apps, platforms and AI products built by Zinopha — browse our work by technology and industry.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main>
        <PortfolioHero />
        <AiBanner />
        <PortfolioExplorer />
      </main>
      <Footer />
    </>
  );
}
