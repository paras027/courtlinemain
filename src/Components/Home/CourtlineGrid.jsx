// components/CourtlineGrid.jsx
import React, { useState } from "react";

const CourtlineGrid = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Grid images data
  const gridImages = [
    {
      id: 1,
      src: "/HomeGrid1.png",
      alt: "Professional padel courts with modern facilities and seating area",
    },
    {
      id: 2,
      src: "/HomeGrid6.png",
      alt: "Modern padel court facilities with professional lighting and equipment",
    },
    {
      id: 3,
      src: "/HomeGrid4.png",
      alt: "Delicious food platter with cheese, crackers and refreshments",
    },
    {
      id: 4,
      src: "/HomeGrid3.png",
      alt: "Professional padel equipment including rackets and balls on court surface",
    },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className=" mx-auto px-6 lg:px-0">
        {/* Grid Container - 2x2 Grid */}
        <div className="grid md:grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">
          {gridImages.map((image, index) => (
            <GridItem
              key={image.id}
              image={image}
              index={index}
              isHovered={hoveredIndex === index}
              onHover={() => setHoveredIndex(index)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Individual Grid Item Component
const GridItem = ({ image, index, isHovered, onHover, onLeave }) => {
  return (
    <div
      className="relative overflow-hidden  cursor-pointer group"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Image with Scale Animation */}
      <div className="relative h-64 lg:h-96 xl:h-120 overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />

        {/* Optional: Dark Overlay on Hover */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            isHovered ? "opacity-20" : "opacity-0"
          }`}
        ></div>

        {/* Optional: Title Overlay */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-6 transition-all duration-300 ${
            isHovered
              ? "transform translate-y-0 opacity-100"
              : "transform translate-y-full opacity-0"
          }`}
        >
          <h3 className="text-white text-xl font-bold font-jos">
            {image.title}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default CourtlineGrid;
