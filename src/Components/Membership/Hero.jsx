import React from "react";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center font-nunito"
      style={{
        backgroundImage: "url('/membership-bg.png')",
      }}
    >
      {/* Content Container */}
      <div className="relative z-10 text-center px-6 lg:px-8  mx-auto">
        {/* Small Heading */}
        <p className="text-white text-lg lg:text-3xl font-normal mb-6 tracking-wide">
          Unlock Exclusive Benefits With Our
        </p>

        {/* Main Heading */}
        <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-8">
          Membership Program
        </h1>

        {/* Description */}
        <p className="text-white text-base lg:text-xl font-normal max-w-4xl mx-auto leading-relaxed mb-12">
          Get priority booking, discounts, and special perks to take your padel
          game to the next level.
        </p>

        {/* Coming Soon */}
        <div className="inline-block">
          <h2 className="text-white text-3xl lg:text-4xl font-semibold tracking-wide">
            Coming Soon.
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Hero;
