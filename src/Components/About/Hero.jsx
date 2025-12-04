// components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      className="relative  bg-cover bg-center bg-no-repeat font-jos"
      style={{
        backgroundImage: "url('/AboutHero2.png')",
      }}
    >
      {/* Content Container - Positioned in bottom right */}
      <div className="relative z-10 h-screen flex items-end justify-end">
        <div className="text-right pr-6 sm:pr-8 lg:pr-12 xl:pr-16 pb-36 sm:pb-16 lg:pb-20 xl:pb-24">
          {/* Main Heading */}
          <h1 className="text-white text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
            About Us
          </h1>
        </div>
      </div>
    </section>
  );
};

export default Hero;
