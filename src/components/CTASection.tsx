import React from "react";

export function CTASection() {
  return (
    <section className="w-full bg-primary relative overflow-hidden py-16">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              height="40"
              id="grid-pattern"
              patternUnits="userSpaceOnUse"
              width="40"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="1"
              ></path>
            </pattern>
          </defs>
          <rect fill="url(#grid-pattern)" height="100%" width="100%"></rect>
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="max-w-container-max mx-auto px-gutter relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <h2 className="font-headline-lg text-3xl md:text-headline-lg text-white font-bold mb-2">
            Ready to give your students the skills that matter?
          </h2>
          <p className="font-body-lg text-body-lg text-primary-fixed-dim">
            Partner with us to bring industry-leading programs to your campus.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="flex flex-col items-center sm:items-end gap-1 text-white">
            <div className="flex items-center gap-2 font-body-md">
              <span
                className="material-symbols-outlined text-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                call
              </span>
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2 font-body-md">
              <span
                className="material-symbols-outlined text-green-400"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                chat
              </span>
              <span>WhatsApp Available</span>
            </div>
          </div>
          <button className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-8 py-4 rounded-full font-bold hover:bg-secondary-fixed-dim transition-all hover:scale-105 shadow-lg shadow-black/20 whitespace-nowrap">
            Contact Us Today
          </button>
        </div>
      </div>
    </section>
  );
}
