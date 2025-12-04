// components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat font-jos"
      style={{
        backgroundImage: "url('/HeroHome.png')",
      }}
    >
      {/* Content Container - Positioned in bottom right */}
      <div className="relative z-10 h-screen flex items-end justify-end">
        <div className="text-right pr-8 lg:pr-16 pb-16 lg:pb-20">
          {/* Main Heading */}
          <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl xl:text-8xl font-semibold leading-tight mb-6">
            Where Competition
            <br />
            Meets Convenience.
          </h1>

          {/* Description */}
          <p className="text-white text-base lg:text-2xl font-normal leading-relaxed">
            Book courts instantly, explore add-ons, and manage your play with
            ease.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
