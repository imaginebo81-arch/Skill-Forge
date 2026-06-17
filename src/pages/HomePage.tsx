import React from "react";
import { HeroSection } from "../components/HeroSection";
import { WhyNowSection } from "../components/WhyNowSection";
import { ProgrammesSection } from "../components/ProgrammesSection";
import { CTASection } from "../components/CTASection";

export function HomePage() {
  return (
    <main className="flex-grow">
      <HeroSection />
      <WhyNowSection />
      <ProgrammesSection />
      <CTASection />
    </main>
  );
}
