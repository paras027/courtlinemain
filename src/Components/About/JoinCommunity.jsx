// components/JoinCommunity.jsx
import React, { useState, useEffect, useRef } from "react";

const JoinCommunity = () => {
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
      className="py-12 sm:py-16 lg:py-0 font-jos mb-10"
      onMouseMove={handleMouseMove}
    >
      <div className=" mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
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
                src="/AboutJoin.png"
                alt="COURTLINE branded cap with tennis balls and padel racket on clean background"
                className="w-full h-150 object-cover rounded-lg lg:rounded-none"
              />
            </div>
          </div>

          {/* Right Side - Text Content with Mouse Animation */}
          <div
            ref={textRef}
            className="order-2 lg:order-2 px-0 sm:px-4 lg:pr-20 text-center lg:text-right transition-transform duration-300 ease-out"
            style={{
              transform: `translateY(${
                mousePosition.y > 0
                  ? -mousePosition.y * 0.02
                  : -mousePosition.y * 0.02
              }px)`,
            }}
          >
            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-grey font-jos leading-tight mb-6 sm:mb-8">
              Join The Courtline Community
            </h2>

            {/* Description */}
            <p className="text-grey text-sm sm:text-base lg:text-lg font-nunito leading-relaxed max-w-2xl mx-auto lg:mx-0 lg:ml-auto">
              Whether you're here to book your next match, fuel up at our café, or restore balance with yoga and sound therapy, Courtline is more than a court booking platform — it's a movement for modern players who live for the game.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinCommunity;
