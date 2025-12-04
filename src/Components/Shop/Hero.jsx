// components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center font-nunito"
      style={{
        backgroundImage: "url('/shop-hero-bg.png')",
      }}
    >
      {/* Content Container */}
      <div className="relative z-10 text-center px-6 lg:px-8 mx-auto">
        {/* Main Heading */}
        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-8  mx-auto">
          Everything You Need For
          <br />
          The <span className="font-black">Game</span>
        </h1>

        {/* Coming Soon */}
        <div className="inline-block mt-8">
          <h2 className="text-white text-3xl lg:text-4xl font-semibold tracking-wide">
            Coming Soon..
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Hero;
