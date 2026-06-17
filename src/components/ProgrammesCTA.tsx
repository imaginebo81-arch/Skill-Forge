import React from "react";

export function ProgrammesCTA() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop px-gutter mb-section-gap-mobile md:mb-section-gap-desktop">
      <div className="max-w-4xl mx-auto bg-primary rounded-[32px] p-10 md:p-16 text-center shadow-lg relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary-container rounded-full blur-3xl opacity-20"></div>
        <div className="relative z-10">
          <h2 className="font-headline-lg text-headline-lg text-on-primary mb-4">
            Empower Your Institution
          </h2>
          <p className="font-body-lg text-body-lg text-primary-fixed-dim mb-8 max-w-2xl mx-auto">
            Partner with SkillForge to integrate our cutting-edge curriculum
            directly into your college or university. Elevate your educational
            offerings with industry-standard training.
          </p>
          <button className="bg-secondary-container text-on-secondary-container font-label-md text-label-md font-bold rounded-full px-8 py-4 hover:bg-secondary-fixed hover:scale-105 transition-all shadow-md inline-flex items-center gap-2">
            Bring This Programme to Your College
            <span className="material-symbols-outlined">school</span>
          </button>
        </div>
      </div>
    </section>
  );
}
