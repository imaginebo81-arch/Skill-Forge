import React from "react";
import { ContactCards } from "../components/ContactCards";
import { ContactForm } from "../components/ContactForm";

export function ContactPage() {
  return (
    <main className="flex-grow pt-12 pb-section-gap-mobile md:pb-section-gap-desktop">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="text-center mb-16">
          <h1 className="font-display-lg text-display-lg text-primary mb-6">
            Get in Touch
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Whether you're a student looking to forge your path or a college
            aiming to elevate your institution, we're here to help.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <ContactCards />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
