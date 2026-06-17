import React from "react";

export function ContactCards() {
  return (
    <div className="flex flex-col gap-8">
      {/* For Students Card */}
      <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:shadow-[0_8px_30px_rgba(26,26,26,0.1)] hover:border hover:border-primary/10 transition-all duration-300">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span
              className="material-symbols-outlined icon-fill"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              school
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-primary">
            For Students
          </h2>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6">
          Have questions about our courses, enrolment, or your learning journey?
          Reach out to our student support team.
        </p>
        <div className="space-y-4">
          <a
            className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors group"
            href="tel:+1234567890"
          >
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
              call
            </span>
            <span className="font-label-md text-label-md">
              +1 (234) 567-890
            </span>
          </a>
          <a
            className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors group"
            href="mailto:students@skillforge.edu"
          >
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
              mail
            </span>
            <span className="font-label-md text-label-md">
              students@skillforge.edu
            </span>
          </a>
        </div>
        <div className="mt-8">
          <a
            className="inline-flex w-full items-center justify-center gap-2 bg-secondary-container text-on-secondary-container font-label-md text-label-md font-bold px-6 py-3 rounded hover:bg-secondary-fixed transition-colors"
            href="#"
          >
            <span className="material-symbols-outlined">forum</span>
            Chat on WhatsApp Now
          </a>
        </div>
      </div>

      {/* For Colleges Card */}
      <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_20px_rgba(26,26,26,0.05)] hover:shadow-[0_8px_30px_rgba(26,26,26,0.1)] hover:border hover:border-primary/10 transition-all duration-300">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-secondary-container/20 flex items-center justify-center text-on-secondary-container">
            <span
              className="material-symbols-outlined icon-fill"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              account_balance
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-primary">
            For Colleges
          </h2>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6">
          Interested in partnering with SkillForge to bring industry-leading
          programmes to your campus?
        </p>
        <div className="space-y-4">
          <a
            className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors group"
            href="tel:+1098765432"
          >
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
              support_agent
            </span>
            <span className="font-label-md text-label-md">
              +1 (098) 765-432 (Partnerships)
            </span>
          </a>
          <a
            className="flex items-center gap-3 text-on-surface hover:text-primary transition-colors group"
            href="mailto:partners@skillforge.edu"
          >
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">
              mail
            </span>
            <span className="font-label-md text-label-md">
              partners@skillforge.edu
            </span>
          </a>
        </div>
        <div className="mt-8">
          <a
            className="inline-flex w-full items-center justify-center gap-2 border-2 border-primary text-primary font-label-md text-label-md font-bold px-6 py-3 rounded hover:bg-primary-container hover:text-on-primary transition-colors"
            href="#"
          >
            <span className="material-symbols-outlined">phone_callback</span>
            Request a Callback
          </a>
        </div>
      </div>
    </div>
  );
}
