"use client";

import HeaderAr from "@/components/ar/HeaderAr";
import HeroAr from "@/components/ar/HeroAr";
import TrustStripAr from "@/components/ar/TrustStripAr";
import StatsAr from "@/components/ar/StatsAr";
import ProblemsAr from "@/components/ar/ProblemsAr";
import HowItWorksAr from "@/components/ar/HowItWorksAr";
import DemoAr from "@/components/ar/DemoAr";
import AudienceAr from "@/components/ar/AudienceAr";
import WaitlistAr from "@/components/ar/WaitlistAr";
import FAQAr from "@/components/ar/FAQAr";
import FooterAr from "@/components/ar/FooterAr";
import StickyCtaAr from "@/components/ar/StickyCtaAr";

export default function HomeAr() {
  return (
    <>
      <div className="ivory-bg" aria-hidden="true" />
      <HeaderAr />
      <main className="relative z-10 overflow-x-clip">
        <HeroAr />
        <TrustStripAr />
        <StatsAr />
        <ProblemsAr />
        <HowItWorksAr />
        <DemoAr />
        <AudienceAr />
        <WaitlistAr />
        <FAQAr />
      </main>
      <div className="relative z-10"><FooterAr /></div>
      <StickyCtaAr />
    </>
  );
}
