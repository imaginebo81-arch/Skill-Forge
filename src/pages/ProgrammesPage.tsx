import React from "react";
import { ProgrammesHeroSection } from "../components/ProgrammesHeroSection";
import { ProgrammesDeliveryFormats } from "../components/ProgrammesDeliveryFormats";
import { ProgrammesDiplomaSection } from "../components/ProgrammesDiplomaSection";
import { ProgrammesCertificates } from "../components/ProgrammesCertificates";
import { ProgrammesCTA } from "../components/ProgrammesCTA";

export function ProgrammesPage() {
  return (
    <main className="flex-grow pt-8 pb-section-gap-mobile md:pb-section-gap-desktop">
      <ProgrammesHeroSection />
      <ProgrammesDeliveryFormats />
      <ProgrammesDiplomaSection />
      <ProgrammesCertificates />
      <ProgrammesCTA />
    </main>
  );
}
