import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LiveFeed from "@/components/LiveFeed";
import Challenge from "@/components/Challenge";
import Community from "@/components/Community";
import RolesHub from "@/components/RolesHub";
import Showcase from "@/components/Showcase";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Challenge />
        <LiveFeed />
        <Community />
        <RolesHub />
        <Showcase />
      </main>
      <Footer />
    </>
  );
}
