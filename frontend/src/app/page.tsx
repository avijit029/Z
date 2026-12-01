import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LiveFeed from "@/components/LiveFeed";
import Challenge from "@/components/Challenge";
import Community from "@/components/Community";
import RolesHub from "@/components/RolesHub";
import Showcase from "@/components/Showcase";
import { getContent } from "@/lib/content";

export default async function HomePage() {
  const { home } = await getContent();
  return (
    <>
      <Header />
      <main>
        <Hero hero={home.hero} clientLogos={home.clientLogos} />
        <Challenge />
        <LiveFeed liveFeed={home.liveFeed} />
        <Community />
        <RolesHub roles={home.roles} />
        <Showcase />
      </main>
      <Footer />
    </>
  );
}
