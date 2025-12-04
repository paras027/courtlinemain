// components/WhatWeStandForCards.jsx
import React, { useState } from "react";

const WhatWeStandForCards = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  // Cards data based on your images
  const cardsData = [
    {
      id: 1,
      title: "Competitive Spirit",
      description:
        " Every game at Courtline is more than fun, it’s about strategy, skill, and the thrill of winning.",
      image: "/Excellence.png",
      bgPosition: "bg-center",
    },
    {
      id: 2,
      title: "Community & Lifestyle",
      description:
        "Beyond the courts, enjoy our Courtline Café, unwind with wellness sessions, and be part of a vibrant sporting community.",
      image: "/Excellence2.png",
      bgPosition: "bg-center",
    },
    {
      id: 3,
      title: "Seamless Access",
      description:
        "Book slots, add-ons, and events in just a few clicks with our digital-first platform.",
      image: "/Excellence3.png",
      bgPosition: "bg-center",
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24 font-jos">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cardsData.map((card) => (
            <StandForCard
              key={card.id}
              card={card}
              isHovered={hoveredCard === card.id}
              onHover={() => setHoveredCard(card.id)}
              onLeave={() => setHoveredCard(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Individual Card Component with Hover Animation
const StandForCard = ({ card, isHovered, onHover, onLeave }) => {
  return (
    <div
      className="relative overflow-hidden rounded-lg cursor-pointer group h-64 sm:h-80 lg:h-96"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Background Image */}
      <div
        className={`absolute inset-0 w-full h-full bg-cover bg-no-repeat transition-all duration-500 ease-out ${
          card.bgPosition
        } ${isHovered ? "blur-xs scale-105" : "blur-0 scale-100"}`}
        style={{
          backgroundImage: `url('${card.image}')`,
        }}
      ></div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-4 sm:px-6">
        {/* Main Title - Always Visible */}
        <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 font-jos leading-tight">
          {card.title}
        </h3>

        {/* Description - Fades in from bottom on hover */}
        <p
          className={`text-white text-xs sm:text-sm lg:text-base font-nunito leading-relaxed transition-all duration-500 ease-out ${
            isHovered
              ? "transform translate-y-0 opacity-100"
              : "transform translate-y-6 opacity-0"
          }`}
        >
          {card.description}
        </p>
      </div>
    </div>
  );
};

export default WhatWeStandForCards;
