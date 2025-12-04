// components/HostEvent.jsx
import React from "react";

const HostEvent = () => {
  const handleEnquiry = () => {
    const phoneNumber = "7889162885";
    const message = "Hi! I'm interested in hosting an event at your padel club. Could you please provide more details?";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24 font-jos">
      <div className=" mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-90 items-center">
          {/* Left Side - Image */}
          <div className="relative flex justify-center lg:justify-start order-1 lg:order-1">
            <img
              src="/host-event-bg2.png"
              alt="Padel rackets and balls on green court surface"
              className="w-300 max-w-md sm:max-w-lg lg:max-w-210 h-auto object-cover"
            />
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6 sm:space-y-8 lg:space-y-10 text-center lg:text-left order-2 lg:order-2">
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] xl:text-[52px] font-medium text-grey leading-[1.1] tracking-tight">
              Host your next event
              <br />
              at our exclusive
              <br />
              boutique padel &
              <br />
              movement club.
            </h2>

            {/* Description */}
            <p className="text-grey text-sm sm:text-base lg:font-light lg:text-lg leading-relaxed lg:leading-6 font-nunito max-w-lg mx-auto lg:mx-0 lg:pr-4">
              Our seasonal events highlight local talent and lifestyle brands, while private bookings give organizations and brands the chance to design customized experiences in a vibrant, dynamic setting.
            </p>

            {/* CTA Button with Hover Animation */}
            <div className="pt-4 sm:pt-6">
              <button 
                onClick={handleEnquiry}
                className="group relative bg-black text-white px-6 sm:px-8 lg:px-15 py-3 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ease-out hover:scale-110 hover:bg-white hover:text-black border-2 border-black shadow-lg hover:shadow-xl"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2 sm:space-x-3">
                  <span className="font-light lg:text-2xl tracking-wide">
                    Make An Enquiry
                  </span>
                  {/* Arrow Icon */}
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HostEvent;
