// components/UpcomingEvents.jsx
import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import axios from "axios";

const UpcomingEvents = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Fetch events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await axios.get("https://courtlinemainbackend.onrender.com/api/users/getEvents"); // Update if your backend URL differs
        setEvents(res.data || []);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Failed to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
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

      let scrollAmount;

      if (isMobile) {
        const cardWidth = window.innerWidth < 640 ? 288 : 320;
        const gap = window.innerWidth < 640 ? 16 : 32;
        const padding = window.innerWidth < 640 ? 16 : 24;

        scrollAmount = cardWidth + gap;
        const centerOffset = (containerWidth - cardWidth) / 2;
        const currentScroll = container.scrollLeft;
        const cardIndex = Math.round(currentScroll / (cardWidth + gap));
        const newIndex = direction === "left" ? cardIndex - 1 : cardIndex + 1;
        const targetScroll = newIndex * (cardWidth + gap) - centerOffset + padding;

        container.scrollTo({ left: Math.max(0, targetScroll), behavior: "smooth" });
      } else {
        scrollAmount = 320;
        const newScrollLeft =
          container.scrollLeft + (direction === "left" ? -scrollAmount : scrollAmount);
        container.scrollTo({ left: newScrollLeft, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    checkScrollButtons();
  }, [events]);

  // ✅ Loading & Error States
  if (loading) {
    return (
      <section className="py-12 sm:py-16 lg:py-24 font-nunito text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-600">Loading events...</h2>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12 sm:py-16 lg:py-24 font-nunito text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold text-red-500">{error}</h2>
      </section>
    );
  }

  if (events.length === 0) {
    return (
      <section className="py-12 sm:py-16 lg:py-24 font-nunito text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-600">
          No upcoming events at the moment.
        </h2>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 lg:py-24 font-nunito">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-jos font-bold text-[#535353] mb-2 sm:mb-4">
            Upcoming Events
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Left Fade */}
          <div className="absolute left-0 top-0 w-8 sm:w-12 lg:w-16 h-full bg-gradient-to-r from-[#FFFAEB] to-transparent z-10 pointer-events-none"></div>
          {/* Right Fade */}
          <div className="absolute right-0 top-0 w-8 sm:w-12 lg:w-16 h-full bg-gradient-to-l from-[#FFFAEB] to-transparent z-10 pointer-events-none"></div>

          {/* Scroll Buttons */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-gray-700" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-gray-700" />
            </button>
          )}

          {/* Events Cards */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScrollButtons}
            className="flex gap-4 sm:gap-8 lg:gap-16 overflow-x-auto scrollbar-hide pb-4 px-4 sm:px-6 lg:px-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ✅ Single Event Card Component (unchanged but dynamic)
// ✅ Single Event Card Component with hover effect
const EventCard = ({ event }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const truncateText = (text, maxLength) => {
    return text && text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  return (
    <div
      className={`flex-shrink-0 overflow-hidden relative cursor-pointer group transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        isMobile ? "w-72 h-[420px]" : "w-80 h-[440px]"
      }`}
      style={{ flex: "0 0 auto" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="w-full h-full relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: event.image
            ? `url('${event.image}')`
            : `url('/defaultEventBg.png')`,
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className={`relative z-10 h-full flex flex-col justify-center items-center ${isMobile ? "py-6 px-3" : "py-8 px-4"}`}>
          
          <h3
            className={`font-bold text-white text-center leading-tight transition-all duration-500 ease-in-out ${
              isMobile ? "text-lg sm:text-xl" : "text-2xl"
            } ${
              isHovered && !isMobile ? "transform -translate-y-16" : "transform translate-y-0"
            }`}
          >
            {truncateText(event.title, 40)}
          </h3>

          <div
            className={`text-center transition-all duration-500 ease-in-out ${
              isHovered || isMobile 
                ? "opacity-100 transform translate-y-0" 
                : "opacity-0 transform translate-y-8"
            }`}
          >
            <p className="text-white text-center text-sm mb-4 opacity-90">
              {truncateText(event.description || "Exciting event — join us soon!", 80)}
            </p>

            <button
              className={`bg-white text-black rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg ${
                isMobile ? "py-2.5 px-4 text-xs sm:text-sm" : "py-3 px-6 text-sm"
              }`}
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};



export default UpcomingEvents;
