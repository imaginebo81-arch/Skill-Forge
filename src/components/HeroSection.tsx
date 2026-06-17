import React from "react";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-5rem)] md:min-h-[calc(100vh-6rem)] lg:min-h-[calc(100vh-8rem)] flex items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 w-full h-full">
        <img
          alt="A vibrant, cinematic shot of a modern university campus at sunset."
          className="w-full h-full object-cover object-center"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlhF05x4n-jcVytRMN1WN1LqzOoTLO109Da63M2vY2T3-1DZni6EMnVvJzg9p0-6FywrpVnpZRs-y6fnkr3t2eYrtYEDBxdrsI63_enw0ezVtm49Dgk0r-srXUtN--yhl68pWjTCZ-ytsRfErxEoVPg_8yjH-cm5GS4h4zGcDvaqgaM1gLMIHiMk6eLwkkMfa6MaDdcF4W2wts-OpgovsFO7H2s-4KTHaAXxBz6ejAQkicBCY71XZBO67LSnnxEJ26Dtt1v4bysmaB"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-background/90"></div>
      </div>
      <div className="relative z-10 max-w-container-max mx-auto px-gutter w-full flex flex-col items-center text-center">
        <h1 className="font-display-lg text-4xl sm:text-5xl md:text-display-lg lg:text-6xl text-white font-extrabold max-w-4xl leading-tight mb-6 drop-shadow-lg">
          INDIA'S FIRST CREATOR-ERA COMMUNICATION & PERFORMANCE PROGRAMS FOR
          STUDENTS
        </h1>
        <p className="font-body-lg text-body-lg md:text-xl text-primary-fixed mb-10 max-w-2xl font-light opacity-90">
          Skills Today, Success Tomorrow. We help students identify their
          passion — and turn it into a career-ready craft.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button className="bg-secondary-container text-on-secondary-container font-label-md text-label-md px-8 py-4 rounded-full font-bold hover:bg-secondary-fixed-dim transition-all hover:scale-105 shadow-lg shadow-secondary/20 flex items-center justify-center gap-2">
            Partner With Us
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </button>
          <button className="bg-transparent border-2 border-white text-white font-label-md text-label-md px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all hover:scale-105 flex items-center justify-center gap-2 backdrop-blur-sm">
            Explore Programmes
          </button>
        </div>
      </div>
    </section>
  );
}
