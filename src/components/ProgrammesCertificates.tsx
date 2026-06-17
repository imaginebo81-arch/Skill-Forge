import React from "react";

export function ProgrammesCertificates() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop px-gutter max-w-container-max mx-auto mb-section-gap-mobile md:mb-section-gap-desktop">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-2">
            Add-On Certificates
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Targeted, intensive short courses designed to rapidly upskill in
            specific domains.
          </p>
        </div>
        <button className="bg-primary text-on-primary font-label-md text-label-md rounded-full px-6 py-2.5 hover:bg-primary-container transition-colors shrink-0">
          View All Certificates
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-outline-variant/30 bg-surface-container-lowest shadow-[0px_4px_20px_rgba(26,26,26,0.02)]">
        <table className="w-full text-left min-w-[600px]">
          <thead className="bg-surface-container-low border-b border-outline-variant/30">
            <tr>
              <th className="py-4 px-6 font-headline-md text-primary text-sm font-semibold">
                Programme Title
              </th>
              <th className="py-4 px-6 font-headline-md text-primary text-sm font-semibold">
                Duration
              </th>
              <th className="py-4 px-6 font-headline-md text-primary text-sm font-semibold">
                Skill Focus
              </th>
              <th className="py-4 px-6 font-headline-md text-primary text-sm font-semibold text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20 font-body-md text-body-md text-on-surface">
            <tr className="hover:bg-surface-container-low/50 transition-colors">
              <td className="py-4 px-6 font-medium flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  forum
                </span>
                Communication Mastery
              </td>
              <td className="py-4 px-6 text-on-surface-variant">8 Weeks</td>
              <td className="py-4 px-6">Interpersonal, Written, Negotiation</td>
              <td className="py-4 px-6 text-right">
                <a
                  className="text-primary hover:text-secondary-container font-label-md text-label-md inline-flex items-center gap-1"
                  href="#"
                >
                  Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </a>
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low/50 transition-colors">
              <td className="py-4 px-6 font-medium flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  campaign
                </span>
                Public Speaking
              </td>
              <td className="py-4 px-6 text-on-surface-variant">6 Weeks</td>
              <td className="py-4 px-6">
                Stage Presence, Persuasion, Vocal Control
              </td>
              <td className="py-4 px-6 text-right">
                <a
                  className="text-primary hover:text-secondary-container font-label-md text-label-md inline-flex items-center gap-1"
                  href="#"
                >
                  Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </a>
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low/50 transition-colors">
              <td className="py-4 px-6 font-medium flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  theater_comedy
                </span>
                Acting for Camera
              </td>
              <td className="py-4 px-6 text-on-surface-variant">12 Weeks</td>
              <td className="py-4 px-6">Method, Improv, Screen Dynamics</td>
              <td className="py-4 px-6 text-right">
                <a
                  className="text-primary hover:text-secondary-container font-label-md text-label-md inline-flex items-center gap-1"
                  href="#"
                >
                  Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </a>
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low/50 transition-colors">
              <td className="py-4 px-6 font-medium flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  mic
                </span>
                Professional Podcasting
              </td>
              <td className="py-4 px-6 text-on-surface-variant">10 Weeks</td>
              <td className="py-4 px-6">
                Audio Engineering, Interviewing, Distribution
              </td>
              <td className="py-4 px-6 text-right">
                <a
                  className="text-primary hover:text-secondary-container font-label-md text-label-md inline-flex items-center gap-1"
                  href="#"
                >
                  Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </a>
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low/50 transition-colors">
              <td className="py-4 px-6 font-medium flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  movie
                </span>
                Digital Filmmaking
              </td>
              <td className="py-4 px-6 text-on-surface-variant">16 Weeks</td>
              <td className="py-4 px-6">
                Directing, Cinematography, Color Grading
              </td>
              <td className="py-4 px-6 text-right">
                <a
                  className="text-primary hover:text-secondary-container font-label-md text-label-md inline-flex items-center gap-1"
                  href="#"
                >
                  Details{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
