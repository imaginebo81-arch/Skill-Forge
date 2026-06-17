import React from "react";
import { AboutHeroSection } from "../components/AboutHeroSection";
import { AboutBentoSection } from "../components/AboutBentoSection";
import { AboutCommitmentSection } from "../components/AboutCommitmentSection";
import { AboutDifferencesSection } from "../components/AboutDifferencesSection";

export function AboutPage() {
  return (
    <main className="flex-grow">
      <AboutHeroSection />
      <AboutBentoSection />
      <AboutCommitmentSection />
      <AboutDifferencesSection />
    </main>
  );
}
