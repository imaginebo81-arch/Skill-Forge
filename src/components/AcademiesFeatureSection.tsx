import React from "react";

export function AcademiesFeatureSection() {
  return (
    <section className="max-w-container-max mx-auto px-gutter py-section-gap-mobile md:py-section-gap-desktop">
      <div className="flex flex-col md:flex-row gap-gutter items-center">
        <div className="w-full md:w-1/2 relative rounded-xl overflow-hidden shadow-lg aspect-square md:aspect-[4/3]">
          <div className="absolute inset-0 bg-tertiary-fixed/20 z-10 mix-blend-multiply"></div>
          <img
            alt="The Free Birds Collective"
            className="w-full h-full object-cover relative z-0"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIOpdrorwCm9r9V-p4B-PtfEfrGCubLlxB27wKvSNgcwuWKrk2bEVAd-Kpy0bB2cSotJNUgQVMEzYZmqCCRaJUMSreQJjf4bHpmTkSnd3VfR1DWeI-1QENR_QKTJIxtTxdaA_DXSVkR0jDUum7H81eLFPBE86pbyEezpGsa1jds_gxvBem8Q-sVBRB2w3UL1ONZWa1rkB_CPMXUOYI9MKz98sIa8EjfbxoPFNgiQI1sOI-N3ED4JqTRJ2PgogO2EACM3_PDa4zwZl9"
          />
          <div className="absolute top-6 left-6 z-20 bg-surface text-tertiary-container px-4 py-2 rounded-full shadow-md flex items-center gap-2 border border-tertiary-fixed">
            <span
              className="material-symbols-outlined text-secondary-container"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="font-label-md text-label-md font-bold uppercase tracking-wider">
              Theatre & Arts
            </span>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-tertiary-container font-label-md text-label-md uppercase tracking-widest font-bold">
              Featured Academy
            </span>
            <h1 className="text-headline-lg-mobile md:text-display-lg font-headline-lg-mobile md:font-display-lg text-primary">
              The Free Birds Collective
            </h1>
          </div>
          <p className="text-body-lg font-body-lg text-on-surface-variant leading-relaxed">
            Headed by the legendary Padma Shri Barry John, The Free Birds
            Collective represents the pinnacle of performative arts education at
            SkillForge. This academy is dedicated to nurturing raw talent into
            polished, expressive professionals capable of commanding global
            stages.
          </p>
          <div className="bg-surface border border-outline-variant/30 rounded-lg p-6 shadow-sm flex flex-col gap-4 mt-2">
            <h3 className="text-headline-md font-headline-md text-primary">
              What Students Gain
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-secondary-container mt-1"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span className="text-body-md font-body-md text-on-surface">
                  Intensive character development and voice modulation
                  workshops.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-secondary-container mt-1"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span className="text-body-md font-body-md text-on-surface">
                  Direct mentorship from industry veterans and acclaimed
                  directors.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-secondary-container mt-1"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span className="text-body-md font-body-md text-on-surface">
                  Opportunities to perform in high-profile showcase events.
                </span>
              </li>
            </ul>
          </div>
          <div className="pt-4">
            <button className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 font-bold flex items-center gap-2">
              Learn From Our Academies
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
