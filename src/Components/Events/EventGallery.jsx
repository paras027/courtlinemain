// components/EventGallery.jsx
import React, { useState, useEffect, useRef } from "react";

const EventGallery = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Desktop gallery images (5-column complex grid)
  const desktopGalleryImages = [
    {
      id: 1,
      src: "/Gallary1.png",
      alt: "Padel players celebrating victory",
      gridClass: "col-start-1 col-end-2 row-start-1 row-end-3",
    },
    {
      id: 2,
      src: "/Gallary2.png",
      alt: "Intense padel match action",
      gridClass: "col-start-1 col-end-2 row-start-3 row-end-4",
    },
    {
      id: 3,
      src: "/Gallary3.png",
      alt: "Professional padel tournament",
      gridClass: "col-start-2 col-end-3 row-start-1 row-end-2",
    },
    {
      id: 4,
      src: "/Gallary4.png",
      alt: "Dynamic padel court scene",
      gridClass: "col-start-2 col-end-4 row-start-2 row-end-3",
    },
    {
      id: 5,
      src: "/Gallary5.png",
      alt: "Community padel gathering",
      gridClass: "col-start-2 col-end-3 row-start-3 row-end-4",
    },
    {
      id: 6,
      src: "/Gallary6.png",
      alt: "Competitive padel doubles",
      gridClass: "col-start-3 col-end-4 row-start-1 row-end-2",
    },
    {
      id: 7,
      src: "/Gallary7.png",
      alt: "Training session highlights",
      gridClass: "col-start-3 col-end-4 row-start-3 row-end-4",
    },
    {
      id: 8,
      src: "/Gallary8.png",
      alt: "Evening padel social event",
      gridClass: "col-start-4 col-end-5 row-start-1 row-end-4",
    },
    {
      id: 9,
      src: "/Gallary9.png",
      alt: "Championship padel finals",
      gridClass: "col-start-5 col-end-6 row-start-1 row-end-3",
    },
    {
      id: 10,
      src: "/Gallary10.png",
      alt: "Youth padel development",
      gridClass: "col-start-5 col-end-6 row-start-3 row-end-4",
    },
  ];

  // Mobile gallery images (simplified 2x4 grid)
  const mobileGalleryImages = [
    {
      id: 1,
      src: "/Gallary1.png",
      alt: "Padel players celebrating victory",
      gridClass: "col-span-1 row-span-2", // Large
    },
    {
      id: 2,
      src: "/Gallary2.png",
      alt: "Intense padel match action",
      gridClass: "col-span-1 row-span-1", // Small
    },
    {
      id: 3,
      src: "/Gallary3.png",
      alt: "Professional padel tournament",
      gridClass: "col-span-1 row-span-1", // Small
    },
    {
      id: 4,
      src: "/Gallary4.png",
      alt: "Dynamic padel court scene",
      gridClass: "col-span-2 row-span-1", // Wide
    },
    {
      id: 5,
      src: "/Gallary5.png",
      alt: "Community padel gathering",
      gridClass: "col-span-1 row-span-1", // Small
    },
    {
      id: 6,
      src: "/Gallary6.png",
      alt: "Competitive padel doubles",
      gridClass: "col-span-1 row-span-2", // Large
    },
  ];

  // Intersection Observer for animation on scroll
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

  return (
    <section
      ref={sectionRef}
      className="py-12 sm:py-16 lg:py-24 font-jos"
      style={{ backgroundColor: "#000000" }}
    >
      <div className=" mx-auto px-4 sm:px-6 lg:px-0">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-semibold text-white mb-4 sm:mb-6">
            Event Gallery
          </h2>
          <p className="text-white font-nunito text-sm sm:text-base lg:text-xl max-w-5xl mx-auto leading-relaxed">
            Relive the best moments from our tournaments, social matches, and padel gatherings. From epic rallies to team celebrations, our gallery captures the energy, passion, and community that makes padel so special.
          </p>
        </div>

        {/* Gallery Grid with Animation */}
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible
              ? "transform scale-100 opacity-100"
              : "transform scale-75 opacity-0"
          }`}
        >
          {/* Mobile Grid (2 columns, 4 rows) - Hidden on lg+ */}
          <div className="block lg:hidden">
            <div className="grid grid-cols-2 grid-rows-4 gap-2 sm:gap-3 h-[400px] sm:h-[500px] max-w-md mx-auto">
              {mobileGalleryImages.map((image) => (
                <GalleryItem key={image.id} image={image} isMobile={true} />
              ))}
            </div>
          </div>

          {/* Desktop Grid (5 columns, 3 rows) - Hidden on mobile, shown on lg+ */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-5 grid-rows-3 gap-3 lg:gap-4 h-[500px] lg:h-[600px] mx-auto">
              {desktopGalleryImages.map((image) => (
                <GalleryItem key={image.id} image={image} isMobile={false} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Individual Gallery Item Component
const GalleryItem = ({ image, isMobile }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`${image.gridClass} relative overflow-hidden  cursor-pointer group`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`w-full h-full bg-cover bg-center transition-transform duration-500 ease-out ${
          isHovered && !isMobile ? "scale-110" : "scale-100"
        }`}
        style={{
          backgroundImage: `url('${image.src}')`,
        }}
      >
        <div className="absolute inset-0 bg-black opacity-10 group-hover:bg-opacity-10 transition-all duration-300"></div>
      </div>
    </div>
  );
};

export default EventGallery;
