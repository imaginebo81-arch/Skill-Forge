import React from "react";

export function AboutDifferencesSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop max-w-container-max mx-auto px-gutter">
      <h2 className="font-headline-lg text-3xl md:text-headline-lg text-primary text-center mb-12">
        What Makes Us Different
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="flex gap-4 items-start p-6 border border-outline-variant/50 rounded-xl hover:border-primary/30 transition-colors">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <div>
            <h4 className="font-headline-md text-headline-md text-primary text-[20px] mb-2">
              Project-Based Learning
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Move beyond theory with capstone projects that solve real business
              problems.
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-start p-6 border border-outline-variant/50 rounded-xl hover:border-primary/30 transition-colors">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <div>
            <h4 className="font-headline-md text-headline-md text-primary text-[20px] mb-2">
              Corporate Partnerships
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Direct pathways to internships and roles at top partner
              organizations.
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-start p-6 border border-outline-variant/50 rounded-xl hover:border-primary/30 transition-colors">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <div>
            <h4 className="font-headline-md text-headline-md text-primary text-[20px] mb-2">
              Flexible Modalities
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Hybrid learning models designed to fit into busy student and
              professional schedules.
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-start p-6 border border-outline-variant/50 rounded-xl hover:border-primary/30 transition-colors">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <div>
            <h4 className="font-headline-md text-headline-md text-primary text-[20px] mb-2">
              Continuous Assessment
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Regular feedback loops rather than high-stakes, stressful final
              examinations.
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-start p-6 border border-outline-variant/50 rounded-xl hover:border-primary/30 transition-colors">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <div>
            <h4 className="font-headline-md text-headline-md text-primary text-[20px] mb-2">
              Soft Skills Integration
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Communication, teamwork, and leadership are woven into every
              technical module.
            </p>
          </div>
        </div>
        <div className="flex gap-4 items-start p-6 border border-outline-variant/50 rounded-xl hover:border-primary/30 transition-colors">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <div>
            <h4 className="font-headline-md text-headline-md text-primary text-[20px] mb-2">
              Alumni Network
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Lifelong access to a community of peers and mentors for continued
              growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
