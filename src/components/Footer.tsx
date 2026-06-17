import React from "react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-surface-container pt-section-gap-mobile md:pt-section-gap-desktop pb-8 full-width">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto px-gutter animate-fade-in-up">
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1781691129/ChatGPT_Image_Jun_17_2026_11_26_25_AM_zadmvu.png"
              alt="SkillForge"
              className="h-16 md:h-20 lg:h-[108px] w-auto object-contain"
            />
          </Link>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
            Empowering the next generation of creators with skills that drive
            success.
          </p>
        </div>
        <div>
          <h4 className="font-label-md text-label-md font-bold text-primary mb-4 uppercase tracking-wider">
            Programs
          </h4>
          <ul className="space-y-2">
            <li>
              <Link
                className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all"
                to="/programmes"
              >
                Programmes
              </Link>
            </li>
            <li>
              <Link
                className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all"
                to="/courses"
              >
                Courses
              </Link>
            </li>
            <li>
              <Link
                className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all"
                to="/academies"
              >
                Our Academies
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-md text-label-md font-bold text-primary mb-4 uppercase tracking-wider">
            Company
          </h4>
          <ul className="space-y-2">
            <li>
              <a
                className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all"
                href="#"
              >
                About Us
              </a>
            </li>
            <li>
              <Link
                className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all"
                to="/contact"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <a
                className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-all"
                href="#"
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-md text-label-md font-bold text-primary mb-4 uppercase tracking-wider">
            Connect
          </h4>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">share</span>
            </a>
            <a
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-gutter mt-16 pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body-md text-body-md text-on-surface-variant text-sm">
          © 2024 SkillForge Education. All Rights Reserved.
        </p>
        <p className="font-body-md text-body-md text-on-surface-variant text-sm flex items-center gap-1">
          Built with{" "}
          <span
            className="material-symbols-outlined text-error text-sm"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            favorite
          </span>{" "}
          for education.
        </p>
      </div>
    </footer>
  );
}
