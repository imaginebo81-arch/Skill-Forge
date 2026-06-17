import React from "react";

export function AboutBentoSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop max-w-container-max mx-auto px-gutter">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-surface rounded-xl p-8 shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:shadow-md hover:border hover:border-primary/10 transition-all border border-transparent flex flex-col justify-center relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-6 text-on-primary">
              <span
                className="material-symbols-outlined icon-fill"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                workspace_premium
              </span>
            </div>
            <h2 className="font-headline-lg text-3xl md:text-headline-lg text-primary mb-4">
              Led by Industry Veterans
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Our curriculum isn't just theoretical. It's crafted and delivered
              by professionals who have spent decades in the trenches of
              top-tier companies. They bring current industry challenges, actual
              case studies, and proven methodologies straight into the
              classroom, ensuring our students are job-ready from day one.
            </p>
          </div>
        </div>
        <div className="md:col-span-4 bg-primary-fixed rounded-xl p-8 border border-primary-fixed-dim flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 border-2 border-primary rounded-full px-4 py-1 mb-6 bg-surface">
              <span
                className="material-symbols-outlined text-secondary text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span className="font-headline-md text-[14px] text-primary">
                NEP 2020 Aligned
              </span>
            </div>
            <h3 className="font-headline-md text-xl md:text-headline-md text-primary mb-3">
              Practical Exposure Mandate
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We fully integrate the National Education Policy 2020 framework by
              prioritizing holistic, multidisciplinary education with a strong
              emphasis on practical skill development and vocational training.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
