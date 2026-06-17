import React from "react";
import { CoursesHeroSection } from "../components/CoursesHeroSection";
import { CoursesGrid } from "../components/CoursesGrid";

export function CoursesPage() {
  return (
    <main className="flex-grow pt-12 pb-section-gap-mobile md:pb-section-gap-desktop">
      <CoursesHeroSection />
      <CoursesGrid />
    </main>
  );
}
