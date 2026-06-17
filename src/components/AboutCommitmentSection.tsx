import React from "react";

export function AboutCommitmentSection() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container">
      <div className="max-w-container-max mx-auto px-gutter text-center">
        <h2 className="font-headline-lg text-3xl md:text-headline-lg text-primary mb-12">
          Our Commitment
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-surface p-8 rounded-xl shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 mx-auto bg-primary-fixed rounded-full flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-3">
              Relevant Curriculum
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Continuously updated course materials that reflect the latest
              tools, technologies, and practices used by industry leaders
              globally.
            </p>
          </div>
          <div className="bg-surface p-8 rounded-xl shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 mx-auto bg-primary-fixed rounded-full flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined">handshake</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-3">
              Hands-on Mentorship
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Direct access to experienced professionals who guide students
              through real-world projects, offering personalized feedback and
              career advice.
            </p>
          </div>
          <div className="bg-surface p-8 rounded-xl shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 mx-auto bg-primary-fixed rounded-full flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-3">
              Career Advancement
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Dedicated placement support, interview preparation, and networking
              opportunities to help students land their desired roles
              seamlessly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
