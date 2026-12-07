"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Stats from "@/components/Stats";
import Problems from "@/components/Problems";
import HowItWorks from "@/components/HowItWorks";
import Demo from "@/components/Demo";
import Audience from "@/components/Audience";
import Waitlist from "@/components/Waitlist";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

export default function Home() {
  return (
    <>
      <div className="ivory-bg" aria-hidden="true" />
      <Header />
      <main className="relative z-10 overflow-x-clip">
        <Hero />
        <TrustStrip />
        <Stats />
        <Problems />
        <HowItWorks />
        <Demo />
        <Audience />
        <Waitlist />
        <FAQ />
      </main>
      <div className="relative z-10"><Footer /></div>
      <StickyCTA />
    </>
  );
}
