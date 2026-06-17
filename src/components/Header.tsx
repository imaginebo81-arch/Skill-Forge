import React, { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Programmes", path: "/programmes" },
    { name: "Courses", path: "/courses" },
    { name: "Our Academies", path: "/academies" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 shadow-sm transition-all duration-300">
      <div className="flex justify-between items-center py-3 lg:py-4 px-4 md:px-gutter max-w-container-max mx-auto">
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <img
            src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1781691129/ChatGPT_Image_Jun_17_2026_11_26_25_AM_zadmvu.png"
            alt="SkillForge"
            className="h-10 md:h-14 lg:h-[72px] w-auto object-contain"
          />
        </Link>
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              className={({ isActive }) =>
                `font-label-md text-label-md hover:text-secondary-container transition-colors duration-200 py-2 ${
                  isActive
                    ? "text-primary font-bold border-b-2 border-secondary"
                    : "text-on-surface-variant hover:text-primary"
                }`
              }
              to={link.path}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="relative hidden xl:block">
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline">
              search
            </span>
            <input
              className="pl-4 pr-10 py-2 bg-surface-container rounded-full border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all w-48 xl:w-64 font-body-md text-body-md"
              placeholder="Search..."
              type="text"
            />
          </div>
          <button className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-4 py-2 lg:px-6 lg:py-2.5 rounded-full font-bold hover:bg-secondary-fixed-dim transition-transform duration-200 hidden md:block hover:scale-95 whitespace-nowrap">
            Partner With Us
          </button>
          <button
            className="lg:hidden text-primary p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-3xl">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-surface shadow-lg transition-all duration-300 overflow-hidden outline-none ${
          isMobileMenuOpen
            ? "max-h-[500px] opacity-100 border-b border-outline-variant/30"
            : "max-h-0 opacity-0 border-none pointer-events-none"
        }`}
      >
        <div className="flex flex-col py-4 px-4 gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              className={({ isActive }) =>
                `font-label-md text-label-md px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive
                    ? "bg-primary-fixed text-on-primary-fixed font-bold"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                }`
              }
              to={link.path}
            >
              {link.name}
            </NavLink>
          ))}
          <div className="mt-4 px-4 md:hidden">
            <button className="w-full bg-secondary-container text-on-secondary-container font-label-md text-label-md px-6 py-3 rounded-full font-bold hover:bg-secondary-fixed-dim transition-transform duration-200">
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
