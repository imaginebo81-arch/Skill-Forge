import React from "react";
import { Link } from "react-router-dom";

export function AboutHeroSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low">
      <div className="max-w-container-max mx-auto px-gutter text-center">
        <h1 className="font-display-lg text-4xl leading-tight sm:text-5xl md:text-display-lg text-primary mb-6">
          {" "}
          Bridging the Gap Between Academia and Industry
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto mb-8">
          At SkillForge Education, we believe that learning should translate
          directly into capability. We are dedicated to transforming traditional
          education by infusing it with real-world, practical skills demanded by
          today's leading industries.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-6 py-3 rounded-lg hover:bg-secondary-fixed transition-colors shadow-sm"
            href="#"
          >
            Become a Partner College
          </a>
          <Link
            className="border-2 border-primary text-primary font-label-md text-label-md px-6 py-3 rounded-lg hover:bg-primary-fixed transition-colors"
            to="/programmes"
          >
            See Our Programmes
          </Link>
        </div>
      </div>
    </section>
  );
}
