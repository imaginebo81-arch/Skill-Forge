import React from "react";

export function CoursesGrid() {
  return (
    <section className="max-w-container-max mx-auto px-gutter mb-section-gap-mobile md:mb-section-gap-desktop">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Course Card 1 */}
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:shadow-[0_8px_30px_rgba(52,20,108,0.1)] hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-primary/10 flex flex-col group relative">
          <div className="absolute top-4 right-4 z-10 bg-surface-container-lowest border border-primary text-primary px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <span
              className="material-symbols-outlined text-[14px] text-secondary-container"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="font-label-md text-caption uppercase font-bold">
              NEP 2020 Aligned
            </span>
          </div>
          <div className="h-48 relative overflow-hidden bg-primary-container">
            <img
              alt="Students engaging in a lively communication workshop"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvx5nrLLEYxqsidgDjIyx-A2KZJOjfjPV4HrukEkDklcHRx1G2AeJJs87cM1AygUTxTLJ7NhsUbHhxreCTmQbAmKxEngjPv4NwZZ0THhylTpFWiz9jasqGJGvZ7jmyXECVg3sqyxgP_GBtFmPEZU0G0EroVRfBeyF6Q0LSjJ2yBMKiZQtnuiRdlbADxMLAppIcLSrABDE27BjM10lkbXy4_rszvjKl1B-U9v07ouH6Sxnj_keA1WBl9UxWhuwYEILrb8MsiWFhLlOq"
            />
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <div className="flex gap-2 mb-3">
              <span className="px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded font-caption text-caption">
                Schools
              </span>
              <span className="px-2 py-1 bg-primary-fixed text-on-primary-fixed rounded font-caption text-caption">
                UG
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-2">
              Communication
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4 flex-grow">
              Master the art of articulate expression, public speaking, and
              active listening to lead with influence.
            </p>
            <div className="border-t border-outline-variant/30 pt-4 mt-auto">
              <p className="font-label-md text-label-md text-primary flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-secondary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                Outcome: Confident Communicator
              </p>
            </div>
          </div>
        </div>

        {/* Course Card 2 */}
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:shadow-[0_8px_30px_rgba(52,20,108,0.1)] hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-primary/10 flex flex-col group relative">
          <div className="h-48 relative overflow-hidden bg-tertiary-container">
            <img
              alt="Digital media production setup with monitors"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiui-DpglrnqELRHgtxYiqDIdDmyOZxoWA6ZDPipb4kPilY-utmwmlUzyZo5NsURz4XZwNm6SuS8B8z6BWFpP5OcNXD6i16sgSuDXmMs5SGgmQxW7FesM8jsTm3iBXl2ZZ_kSBDVjNy47hKecRyny_1_x7ksosCvpQ9e-KlmeENXkIiHDN9SiioiopAfCWa6BrC178hF3pJ4nEk_SQ0ZVi_OfFJ2wsW8ahVEE47iFzjMASaf_X7lO2cHcB4KURPkEzdZBEuGWLy5_a"
            />
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <div className="flex gap-2 mb-3">
              <span className="px-2 py-1 bg-primary-fixed text-on-primary-fixed rounded font-caption text-caption">
                UG
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-2">
              Digital Media
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4 flex-grow">
              Navigate the digital landscape from content creation strategies to
              advanced platform analytics.
            </p>
            <div className="border-t border-outline-variant/30 pt-4 mt-auto">
              <p className="font-label-md text-label-md text-primary flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-secondary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                Outcome: Digital Strategist
              </p>
            </div>
          </div>
        </div>

        {/* Course Card 3 */}
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:shadow-[0_8px_30px_rgba(52,20,108,0.1)] hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-primary/10 flex flex-col group relative">
          <div className="h-48 relative overflow-hidden bg-surface-tint">
            <img
              alt="Professional movie camera on set"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO0qCx5BAcJe8c52Ct768M_gxXg1Q3PwLJewBUkBf2wdgO3J1yzbnoDwXRVX9T_6IMk_M8fmped-zPttRm80ArO4DEr0g1sqjgmGtakitYBC1rHna7QFYGCjG87gFMkxD6D10IYWVcrC0AFh7jP9GKvNbiv5HNMpMU2v9iMwXuuiuSGlpDKq8149W5qdByRKSI7JrG017UuQzsVD3OzNOYlpw9Kyj5La1c-Dw8mQ1oDionXbGBkTtBY2s6bwahCE60VJ6xrqkyes-k"
            />
          </div>
          <div className="p-6 flex-grow flex flex-col">
            <div className="flex gap-2 mb-3">
              <span className="px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded font-caption text-caption">
                Schools
              </span>
              <span className="px-2 py-1 bg-primary-fixed text-on-primary-fixed rounded font-caption text-caption">
                UG
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-2">
              Filmmaking
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4 flex-grow">
              Learn visual storytelling, from scriptwriting and storyboarding to
              directing and post-production.
            </p>
            <div className="border-t border-outline-variant/30 pt-4 mt-auto">
              <p className="font-label-md text-label-md text-primary flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-secondary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                Outcome: Visual Storyteller
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
