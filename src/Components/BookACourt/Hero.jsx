// components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat font-jos"
      style={{
        backgroundImage: "url('/BookHero.png')",
      }}
    >
      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Content Container - Positioned in bottom right */}
      <div className="relative z-10 h-screen flex items-end justify-end">
        <div className="text-right pr-6 sm:pr-8 md:pr-12 lg:pr-16 xl:pr-20 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 max-w-4xl">
          {/* Main Heading */}
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 sm:mb-6 lg:mb-8">
            Book Your Court.
          </h1>

          {/* Description */}
          <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl font-nunito leading-relaxed">
            Choose your slot, gear up, and get ready for an intense match on our
            world-class Mondo courts.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
