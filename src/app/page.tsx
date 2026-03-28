import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Stats from "@/components/stats";
import Pricing from "@/components/pricing";
import Changelog from "@/components/changelog";
import Tutorials from "@/components/tutorials";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Stats />
        <Pricing />
        <Changelog />
        <Tutorials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
