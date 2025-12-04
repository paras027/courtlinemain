// components/CourtlineCafe.jsx
import React, { useState, useEffect, useRef } from "react";

const CourtlineCafe = () => {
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
      className="py-12 sm:py-16 lg:py-5 font-jos"
      onMouseMove={handleMouseMove}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 lg:flex gap-8 sm:gap-12 lg:gap-10 items-center">
          {/* Left Side - Image with Fade-in Animation */}
          <div className="relative order-1 lg:order-1">
            <div
              className={`transition-all duration-1000 ease-out ${
                isVisible
                  ? "transform translate-y-0 opacity-100"
                  : "transform translate-y-12 opacity-0"
              }`}
            >
              <img
                src="/CafeHome.png"
                alt="Delicious pizza with padel balls and racket on wooden table"
                className="w-700 h-auto object-cover rounded-lg lg:rounded-none"
              />
            </div>
          </div>

          {/* Right Side - Text Content with Mouse Animation */}
          <div
            ref={textRef}
            className="order-2 lg:order-2 px-0 sm:px-4 lg:pr-20 text-center lg:text-end transition-transform duration-300 ease-out"
            style={{
              transform: `translateY(${
                mousePosition.y > 0
                  ? -mousePosition.y * 0.02
                  : -mousePosition.y * 0.02
              }px)`,
            }}
          >
            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl text-grey font-jos leading-tight">
              Courtline Café
            </h2>

            {/* Subheading */}
            <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-grey font-nunito mb-3">
              Fuel Up Between Matches.
            </h3>

            {/* Description Paragraph */}
            <p className="text-grey text-sm sm:text-base font-light lg:text-lg font-nunito leading-6">
             At Courtline, the game doesn’t end on the court. Our café is the perfect spot to relax, recharge, and refuel after an intense match. From fresh pizzas and quick bites to energizing drinks, we’ve got everything you need to keep going strong.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourtlineCafe;
