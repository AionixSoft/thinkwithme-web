import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Pricing from "@/components/pricing";
import Changelog from "@/components/changelog";
import Tutorials from "@/components/tutorials";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Changelog />
        <Tutorials />
      </main>
      <Footer />
    </>
  );
}
