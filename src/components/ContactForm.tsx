import React from "react";

export function ContactForm() {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-8 md:p-10 shadow-[0_4px_20px_rgba(26,26,26,0.05)] border border-outline-variant/30">
      <h3 className="font-headline-lg text-headline-lg text-primary mb-2">
        Send us a Message
      </h3>
      <p className="font-body-md text-body-md text-on-surface-variant mb-8">
        Fill out the form below and we'll get back to you within 24 hours.
      </p>
      <form className="space-y-6">
        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-3">
            I am enquiring as a:
          </label>
          <div className="flex flex-wrap gap-4">
            <label className="relative flex items-center justify-center cursor-pointer">
              <input
                className="peer sr-only"
                name="role"
                type="radio"
                value="student"
                defaultChecked
              />
              <div className="px-6 py-3 rounded border border-outline-variant text-on-surface-variant peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary font-label-md text-label-md transition-all">
                Student
              </div>
            </label>
            <label className="relative flex items-center justify-center cursor-pointer">
              <input
                className="peer sr-only"
                name="role"
                type="radio"
                value="college"
              />
              <div className="px-6 py-3 rounded border border-outline-variant text-on-surface-variant peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary font-label-md text-label-md transition-all">
                College Representative
              </div>
            </label>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              className="block font-label-md text-label-md text-on-surface mb-1"
              htmlFor="name"
            >
              Full Name
            </label>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant rounded px-4 py-3 font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              id="name"
              placeholder="John Doe"
              type="text"
            />
          </div>
          <div>
            <label
              className="block font-label-md text-label-md text-on-surface mb-1"
              htmlFor="phone"
            >
              Phone Number
            </label>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant rounded px-4 py-3 font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              id="phone"
              placeholder="+1 (555) 000-0000"
              type="tel"
            />
          </div>
        </div>
        <div>
          <label
            className="block font-label-md text-label-md text-on-surface mb-1"
            htmlFor="email"
          >
            Email Address
          </label>
          <input
            className="w-full bg-surface-container-lowest border border-outline-variant rounded px-4 py-3 font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
            id="email"
            placeholder="john@example.com"
            type="email"
          />
        </div>
        <div>
          <label
            className="block font-label-md text-label-md text-on-surface mb-1"
            htmlFor="message"
          >
            Message
          </label>
          <textarea
            className="w-full bg-surface-container-lowest border border-outline-variant rounded px-4 py-3 font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
            id="message"
            placeholder="How can we help you?"
            rows={5}
          ></textarea>
        </div>
        <button
          className="w-full bg-primary text-on-primary font-label-md text-label-md font-bold px-8 py-4 rounded hover:bg-primary-container transition-colors shadow-sm"
          type="submit"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
