import React from "react";

export function CoursesHeroSection() {
  return (
    <section className="max-w-container-max mx-auto px-gutter mb-section-gap-mobile md:mb-section-gap-desktop text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display-lg text-4xl sm:text-5xl md:text-display-lg text-primary mb-4 leading-tight">
          Discover Your Potential
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
          Explore our industry-aligned courses designed to equip you with the
          skills needed to thrive in today's dynamic world. Whether you're a
          school student or an undergraduate, we have a path for you.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-6 py-3 bg-secondary-container text-on-secondary-container font-label-md text-label-md rounded-lg font-bold hover:bg-secondary-fixed transition-colors shadow-sm">
            Enquire About a Course
          </button>
          <button className="px-6 py-3 border-2 border-primary text-primary font-label-md text-label-md rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">chat</span>
            WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
}
