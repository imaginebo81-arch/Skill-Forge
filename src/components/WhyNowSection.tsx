import React from "react";

export function WhyNowSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop bg-surface relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="max-w-container-max mx-auto px-gutter relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-secondary-container/20 to-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img
              alt="A group of diverse, modern college students engaged in a collaborative discussion."
              className="rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative z-10 object-cover aspect-square md:aspect-[4/3]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWtMXMyYnwfkB2v0o-CZiZOb5VSp-t3PBhrwGN2WxPkIb6eku-kSxJCxo-h_zizMrGrwx8Y9M6S9P3Ve8D5l2mYRmCb0ahwPolPiov2HeeDE16yfmplLzBGO3fFZUEC5KZYkcHfJAH1LHCrfJNX0EduhBO55OzkuUwcY7A_OlSbY5r52UH6Dor7vgnqfq7-nxfSLXCpEdI2Mq5z_maVbR8k7zx3hteFwGOI_DuGYeXm-CAB8OK88BmazcFCqMkqOUVOxPMGrHBXHHg"
            />
            <div className="absolute -top-6 -right-6 z-20 bg-white border-2 border-primary rounded-full px-6 py-3 shadow-xl flex items-center gap-2 transform rotate-3 hover:rotate-0 transition-transform cursor-default">
              <span
                className="material-symbols-outlined text-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <span className="font-headline-md text-label-md font-bold text-primary uppercase tracking-wide">
                NEP 2020 Aligned
              </span>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="font-headline-lg text-3xl md:text-headline-lg text-primary font-bold">
              ALIGNED WITH NEP 2020.
            </h2>
            <h3 className="font-headline-md text-xl md:text-headline-md text-on-surface-variant font-medium">
              A degree opens the door. Skills decide what happens next.
            </h3>
            <div className="w-20 h-1 bg-secondary rounded-full"></div>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              The modern professional landscape demands more than just
              theoretical knowledge. It requires actionable skills, creative
              problem-solving, and the ability to communicate effectively. We
              bridge the gap between traditional academia and industry
              expectations, providing students with the practical tools they
              need to thrive in the Creator-Era.
            </p>
            <ul className="space-y-4 mt-8">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-1">
                  check_circle
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Practical, hands-on learning modules.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-1">
                  check_circle
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Industry-vetted curriculum.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-1">
                  check_circle
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Focus on communication and digital fluency.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
