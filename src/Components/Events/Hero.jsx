// components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
      style={{
        backgroundImage: "url('/HomeHero.png')",
      }}
    >
      {/* Content Container */}
      <div className="w-full mx-auto px-6 lg:px-8">
        <div className="flex justify-center lg:justify-end">
          {/* Text Content */}
          <div className="text-center lg:text-left max-w-2xl lg:max-w-[54rem]">
            {/* Main Heading */}
            <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-8xl font-bold leading-tight mb-6 md:pt-30 lg:mb-8">
              You Will Get More Space To Play
            </h1>

            {/* Description */}
            <div className="text-white text-base font-light sm:text-lg md:text-xl lg:text-[23px] leading-4 mb-8 lg:mb-12">
              <p className="mb-4">
                Where sport meets community! from exciting padel matches to
                social evenings
              </p>
              <p className="mb-4">
                At our café, there's always something happening here.
              </p>
              <p className="mb-6 lg:mb-8">Join us every week for:</p>

              {/* Features List */}
              <ul className="space-y-3 lg:space-y-4 text-left inline-block">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-4 flex-shrink-0"></span>
                  <span>Thrilling games</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-4 flex-shrink-0"></span>
                  <span>Fun gatherings</span>
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-4 flex-shrink-0"></span>
                  <span>Unforgettable moments</span>
                </li>
              </ul>
            </div>

            {/* CTA Button */}
            {/* <div className="flex justify-center lg:justify-start">
              <button className="flex items-center space-x-3 bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                <img src="/Ball.svg" alt="Tennis Ball" className="w-6 h-6" />
                <div className="w-px h-6 bg-gray-300"></div>
                <span className="font-medium tracking-wide">
                  BOOK A COURT NOW
                </span>
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
