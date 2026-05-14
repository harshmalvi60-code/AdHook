import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HookTicker } from "@/components/HookTicker";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Niches } from "@/components/Niches";
import { WhyAndCTA } from "@/components/WhyAndCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HookTicker />
        <Features />
        <HowItWorks />
        <Niches />
        <WhyAndCTA />
      </main>
      <Footer />
    </>
  );
}
