import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const EventsPossibilities = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Events possibilities data
  const eventsPossibilitiesData = [
    {
      id: 1,
      title: "Daily Padel Sessions",
      image: "/EventsPossibilities1.png",
    },
    {
      id: 2,
      title: "Tournaments & Leagues",
      image: "/EventsPossibilities2.png",
    },
    {
      id: 3,
      title: "Training Clinics",
      image: "/EventsPossibilities3.png",
    },
    {
      id: 4,
      title: "Social Nights",
      image: "/EventsPossibilities4.png",
    },
    {
      id: 5,
      title: "Family & Kids Events",
      image: "/EventsPossibilities5.png",
    },
  ];

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  // Smart scroll function with mobile centering
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const containerWidth = container.clientWidth;
      const isMobile = window.innerWidth < 1024;

      if (isMobile) {
        // Mobile: Calculate scroll to center cards
        const cardWidth = window.innerWidth < 640 ? 280 : 320; // Responsive card width
        const gap = window.innerWidth < 640 ? 16 : 24; // gap-4 vs gap-6
        const padding = window.innerWidth < 640 ? 16 : 24; // px-4 vs px-6

        // Calculate centering
        const centerOffset = (containerWidth - cardWidth) / 2;
        const currentScroll = container.scrollLeft;
        const cardIndex = Math.round(currentScroll / (cardWidth + gap));
        const newIndex = direction === "left" ? cardIndex - 1 : cardIndex + 1;
        const targetScroll =
          newIndex * (cardWidth + gap) - centerOffset + padding;

        container.scrollTo({
          left: Math.max(0, targetScroll),
          behavior: "smooth",
        });
      } else {
        // Desktop: Original scroll behavior
        const scrollAmount = 320;
        const newScrollLeft =
          container.scrollLeft +
          (direction === "left" ? -scrollAmount : scrollAmount);
        container.scrollTo({
          left: newScrollLeft,
          behavior: "smooth",
        });
      }
    }
  };

  useEffect(() => {
    checkScrollButtons();
  }, []);

  return (
    <section className="py-12 sm:py-16 lg:py-24 font-nunito">
      <div className="mx-auto px-4 sm:px-6 lg:mx-10 lg:px-8">
        {/* Section Header - LEFT ALIGNED as in image */}
        <div className="text-left mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl text-grey font-jos font-semibold mb-4 sm:mb-6">
            Other Event Activities
          </h2>
          <p className="text-grey text-sm sm:text-base lg:text-xl font-semibold leading-relaxed max-w-4xl">
            Discover activities that bring people together on and off the court. From thrilling padel matches and competitive leagues to relaxed social nights at our café, there's an event for everyone to enjoy.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Left Fade Effect - Responsive */}
          <div className="absolute left-0 top-0 w-8 sm:w-12 lg:w-16 h-full bg-gradient-to-r from-[#FFFAEB] to-transparent z-10 pointer-events-none"></div>

          {/* Right Fade Effect - Responsive */}
          <div className="absolute right-0 top-0 w-8 sm:w-12 lg:w-16 h-full bg-gradient-to-l from-[#FFFAEB] to-transparent z-10 pointer-events-none"></div>

          {/* Left Scroll Button */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-gray-700" />
            </button>
          )}

          {/* Right Scroll Button */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-gray-700" />
            </button>
          )}

          {/* Cards Container */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScrollButtons}
            className="flex gap-4 sm:gap-6 lg:gap-6 overflow-x-auto scrollbar-hide pb-4 px-4 sm:px-6 lg:px-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {eventsPossibilitiesData.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Individual Event Card Component with Character Animation - Responsive
const EventCard = ({ event }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [animatedTitle, setAnimatedTitle] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isHovered && !isMobile) {
      // Character by character animation from left to right - ONLY ON DESKTOP
      let currentIndex = 0;
      const title = event.title;
      setAnimatedTitle("");

      const animateTitle = () => {
        if (currentIndex < title.length) {
          setAnimatedTitle(title.slice(0, currentIndex + 1));
          currentIndex++;
          setTimeout(animateTitle, 50); // 50ms delay per character
        }
      };

      // Start animation after a small delay
      setTimeout(animateTitle, 100);
    } else {
      // Reset to original title when not hovered or on mobile
      setAnimatedTitle("");
    }
  }, [isHovered, event.title, isMobile]);

  return (
    <div
      className={`flex-shrink-0 cursor-pointer group ${
        isMobile ? "w-70 sm:w-80" : "w-80"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Card - Responsive height */}
      <div className="relative overflow-hidden rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
        <div
          className={`w-full bg-cover bg-center bg-no-repeat ${
            isMobile ? "h-80 sm:h-96" : "h-105"
          }`}
          style={{
            backgroundImage: `url('${event.image}')`,
          }}
        >
          {/* Optional: Add subtle overlay for better image quality */}
          <div className="absolute inset-0 bg-black opacity-10"></div>
        </div>
      </div>

      {/* Title Below Image with Left Border Line */}
      <div className={`${isMobile ? "mt-4" : "mt-6"}`}>
        <h3
          className={`font-jos font-semibold text-left border-l-2 border-gray-400 ${
            isMobile ? "text-lg sm:text-xl pl-3" : "text-2xl pl-4"
          }`}
        >
          {/* Animated characters - ONLY ON DESKTOP */}
          <span className="text-black">
            {isHovered && !isMobile ? animatedTitle : ""}
          </span>
          {/* Remaining gray characters */}
          <span className="text-grey transition-colors duration-200">
            {isHovered && !isMobile
              ? event.title.slice(animatedTitle.length)
              : event.title}
          </span>
        </h3>
      </div>
    </div>
  );
};

export default EventsPossibilities;
