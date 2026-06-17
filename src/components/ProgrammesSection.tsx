import React from "react";

export function ProgrammesSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-3xl md:text-headline-lg text-primary font-bold mb-4">
            Our Programmes
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Tailored educational pathways designed to fit varying student needs
            and institutional schedules.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          <div className="lg:col-span-2 lg:row-span-2 bg-primary rounded-2xl p-8 border border-outline-variant/20 shadow-sm hover:shadow-[0_8px_30px_rgba(52,20,108,0.1)] transition-all group relative overflow-hidden flex flex-col justify-end">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-primary/10 z-10"></div>
            <img
              alt="Students in a highly immersive, professional learning lab."
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtmY-bfe6GFIq08YeJYFYpTiFuBD0VBNsBmlnOjscJ9cwPE2X5yB_kbWxJPFUgDcBsEhJPGwFRn-CahSvsKLJgL-CTOgsUk9YNlA4lrmokIL6vzM3z_yC1JSQITit62cQmi2khp3MiOoUaCdrlAsttPQsYfTBN9bHUM3ecDQxPhkQd8JPwI5aEVaST7Xs4_KVgVhdS2LaC2wPJV9cuNASu7RjBcdP6JGHMuqDQwuB3foD4v6A8Uwg6KBIcbn_WoBiJOfGYX31fj6fh"
            />
            <div className="relative z-20">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
                <span
                  className="material-symbols-outlined text-on-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  workspace_premium
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-white font-bold mb-2">
                Yearly Diploma
              </h3>
              <p className="font-body-md text-body-md text-white/90">
                A comprehensive, deep-dive into creator-era skills, fully
                integrated into the academic calendar for maximum impact.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-outline-variant/20 shadow-sm hover:shadow-[0_8px_30px_rgba(52,20,108,0.1)] transition-all group hover:-translate-y-1">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">calendar_clock</span>
            </div>
            <h3 className="font-headline-md text-lg text-primary font-bold mb-3">
              Weekend Certificate
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Intensive weekend modules designed for focused skill acquisition
              without disrupting weekday coursework.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-outline-variant/20 shadow-sm hover:shadow-[0_8px_30px_rgba(52,20,108,0.1)] transition-all group hover:-translate-y-1">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
              <span className="material-symbols-outlined">group_work</span>
            </div>
            <h3 className="font-headline-md text-lg text-primary font-bold mb-3">
              College Workshop
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              High-energy, short-term workshops delivered on-campus to spark
              interest and introduce core concepts.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-outline-variant/20 shadow-sm hover:shadow-[0_8px_30px_rgba(52,20,108,0.1)] transition-all group hover:-translate-y-1 lg:col-start-3 lg:row-start-2">
            <div className="w-12 h-12 bg-secondary-container/30 text-secondary rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-colors">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                wb_sunny
              </span>
            </div>
            <h3 className="font-headline-md text-lg text-primary font-bold mb-3">
              Summer/Winter Boot Camp
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-sm">
              Immersive holiday programs designed to accelerate learning and
              build substantial portfolio pieces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
