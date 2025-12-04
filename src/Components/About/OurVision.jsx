// components/OurVision.jsx
import React, { useState, useEffect, useRef } from "react";

const OurVision = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  // Intersection Observer for image fade-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Mouse movement handler for text animation
  const handleMouseMove = (e) => {
    if (textRef.current) {
      const rect = textRef.current.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const mouseY = e.clientY;

      setMousePosition({
        x: e.clientX - rect.left,
        y: mouseY - centerY,
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-12 sm:py-16 lg:py-24 font-jos"
      onMouseMove={handleMouseMove}
    >
      <div className=" mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Side - Text Content with Mouse Animation */}
          <div
            ref={textRef}
            className="order-2 lg:order-1 px-0 sm:px-4 lg:pl-20 transition-transform duration-300 ease-out"
            style={{
              transform: `translateY(${
                mousePosition.y > 0
                  ? -mousePosition.y * 0.02
                  : -mousePosition.y * 0.02
              }px)`,
            }}
          >
            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-grey font-jos leading-tight text-center lg:text-left mb-6 sm:mb-8">
              Our Vision
            </h2>

            {/* Vision Statement */}
            <p className="text-grey text-sm sm:text-base lg:text-lg font-nunito leading-relaxed text-center lg:text-left">
              To redefine padel by building a culture of competitive, world-class play, supported by premium facilities and a community that thrives on passion and performance.
            </p>
          </div>

          {/* Right Side - Image with Fade-in Animation */}
          <div className="relative order-1 lg:order-2">
            <div
              className={`transition-all duration-1000 ease-out ${
                isVisible
                  ? "transform translate-y-0 opacity-100"
                  : "transform translate-y-12 opacity-0"
              }`}
            >
              <img
                src="/Vision.png"
                alt="Professional padel court facility with multiple courts, modern lighting and premium surfaces"
                className="w-full h-auto object-cover rounded-lg lg:rounded-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;
