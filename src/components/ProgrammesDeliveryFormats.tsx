import React from "react";

export function ProgrammesDeliveryFormats() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop px-gutter max-w-container-max mx-auto bg-surface-container-low rounded-[32px] mb-section-gap-mobile md:mb-section-gap-desktop">
      <div className="mb-12 text-center pt-8">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
          Flexible Delivery Formats
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
          Choose the learning style that fits your lifestyle. Our programmes are
          designed to be accessible without compromising on quality.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter pb-8 px-8">
        <div className="bg-surface-container-lowest rounded-xl p-[32px] shadow-[0px_4px_20px_rgba(26,26,26,0.05)] hover:shadow-md hover:border hover:border-primary/10 transition-all group">
          <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              school
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-2 text-lg">
            On-Campus
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant text-sm">
            Immersive, full-time learning at our state-of-the-art facilities
            with direct access to mentors.
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-[32px] shadow-[0px_4px_20px_rgba(26,26,26,0.05)] hover:shadow-md hover:border hover:border-primary/10 transition-all group">
          <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center mb-6 text-on-secondary-container group-hover:scale-110 transition-transform">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              laptop_mac
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-2 text-lg">
            100% Online
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant text-sm">
            Learn from anywhere in the world with our interactive virtual
            classrooms and on-demand content.
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-[32px] shadow-[0px_4px_20px_rgba(26,26,26,0.05)] hover:shadow-md hover:border hover:border-primary/10 transition-all group">
          <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center mb-6 text-tertiary group-hover:scale-110 transition-transform">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              sync
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-2 text-lg">
            Hybrid Blend
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant text-sm">
            The best of both worlds. Combine flexible online learning with
            crucial in-person workshops.
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-[32px] shadow-[0px_4px_20px_rgba(26,26,26,0.05)] hover:shadow-md hover:border hover:border-primary/10 transition-all group">
          <div className="w-12 h-12 rounded-full bg-primary-fixed-dim flex items-center justify-center mb-6 text-primary-container group-hover:scale-110 transition-transform">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              business_center
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-2 text-lg">
            Corporate
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant text-sm">
            Customized training programmes delivered directly to your
            organization to upskill your team.
          </p>
        </div>
      </div>
    </section>
  );
}
