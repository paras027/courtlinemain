// components/WhatWeStandFor.jsx
import React, { useState } from "react";

const WhatWeStandFor = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-12 sm:py-16 lg:py-24 font-jos">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-right mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-grey font-jos font-semibold">
            What We Stand For
          </h2>
        </div>

        {/* Image Card with Hover Animation */}
        <div
          className="relative overflow-hidden rounded-lg cursor-pointer group h-64 sm:h-80 lg:h-96"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Background Image */}
          <div
            className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-500 ease-out ${
              isHovered ? "blur-xs scale-105" : "blur-0 scale-100"
            }`}
            style={{
              backgroundImage: "url('/ExcellenceAbout2.png')",
            }}
          ></div>

          {/* Content Overlay */}
          <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6 sm:px-8 lg:px-12">
            {/* Main Heading - Always Visible */}
            <h3 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 font-jos">
              Excellence In Play
            </h3>

            {/* Subheading - Fades in from bottom on hover */}
            <p
              className={`text-white text-sm sm:text-base lg:text-lg font-nunito leading-relaxed max-w-3xl transition-all duration-500 ease-out ${
                isHovered
                  ? "transform translate-y-0 opacity-100"
                  : "transform translate-y-8 opacity-0"
              }`}
            >
              From our mondo courts to professional facilities, we bring players
              the finest experience possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeStandFor;
