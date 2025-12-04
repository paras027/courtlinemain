// components/AboutUs.jsx
import React, { useState, useEffect, useRef } from "react";

const AboutUs = () => {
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
      <div className="mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 lg:flex gap-8 sm:gap-12 lg:gap-10 items-center">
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
            <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl text-grey font-jos leading-tight text-center lg:text-left">
              Padel at Courtline
            </h2>

            {/* Subheading */}
            <h3 className="text-lg sm:text-xl lg:text-2xl font-medium text-grey font-nunito mb-3 text-center lg:text-left">
              Reinventing Padel, One Match at a Time
            </h3>

            {/* First Paragraph */}
            <p className="text-grey text-sm sm:text-base lg:text-lg font-nunito leading-relaxed text-center lg:text-left">
              At Courtline, we’ve redefined the padel experience with professional facilities and a thriving community of passionate players. Whether you’re sharpening your skills, taking on rivals, or chasing that adrenaline rush,
              Courtline is your ultimate destination for the most competitive and thrilling matches in town.
            </p>

            <p className="text-grey text-sm sm:text-base mt-5 lg:text-lg font-nunito leading-relaxed text-center lg:text-left">
              With Spanish Mondo courts, every rally feels smoother, faster, and more controlled — delivering a true pro-level experience

            </p>
          </div>

          {/* Right Side - Image with Fade-in Animation */}
          <div className="relative order-1 lg:order-2 flex-shrink-0 lg:w-[700px]">

            <div
              className={`transition-all duration-1000 ease-out ${
                isVisible
                  ? "transform translate-y-0 opacity-100"
                  : "transform translate-y-12 opacity-0"
              }`}
            >
              <img
                src="/HomeAbout3.png"
                alt="Professional padel racket through court net with tennis ball"
                className="w-600 h-auto object-cover rounded-lg lg:rounded-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
