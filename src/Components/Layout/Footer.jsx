// components/Footer.jsx
import React, { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    // WhatsApp group invite link - replace with your actual group link
    const whatsappGroupLink = "https://chat.whatsapp.com/JhZrXW8L2e86yzvwsr7JtE?mode=hqrt3";
    
    // Open WhatsApp group in new tab
    window.open(whatsappGroupLink, '_blank');
    
    // Show success message and clear email
    setMessage("✅ Opening WhatsApp group! Welcome to the community!");
    setEmail("");
    
    // Clear message after 3 seconds
    setTimeout(() => setMessage(""), 3000);
  };

  const footerLinks = {
    main: [
      { name: "Home", href: "/" },
      { name: "Events", href: "/events" },
      { name: "About Us", href: "/about-us" },
      { name: "Contact Us", href: "/contact" },
      { name: "Shop", href: "/shop" },
      { name: "Membership Program", href: "/membership-program" },
      { name: "Book A Court", href: "/book-a-court" },
      { name: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  };

  return (
    <footer className="bg-white border-t border-gray-100 py-12 lg:py-16">
      <div className=" mx-10 px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo and Newsletter Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="/LogoFooter.svg"
                alt="CourtLine Logo"
                className="h-8 w-auto"
              />
            </div>

            {/* Newsletter Section */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-black">
                Join The Community
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Subscribe Now For The Latest News And Insights.
              </p>

              {/* Newsletter Form */}
              <form
                onSubmit={handleEmailSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md"
              >
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email Address"
                    className="w-full px-0 py-2 text-sm text-gray-600 placeholder-gray-400 bg-transparent border-0 border-b border-gray-300 focus:border-[#81C448] focus:outline-none focus:ring-0 transition-colors duration-200"
                    required

                  />
                </div>
                <button
                  type="submit"
className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors duration-200 whitespace-nowrap"
                >
                  Join Now
                </button>
              </form>
              
              {/* Status Message */}
              {message && (
                <p className={`text-sm mt-2 ${message.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
                  {message}
                </p>
              )}
            </div>
          </div>

          {/* Address Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black">Address</h3>
            <div className="text-gray-600 text-sm leading-relaxed">
              <p>Courtline,</p>
              <p>Next to Tata Tower,</p>
              <p>Gill Avenue, Kansal</p>
              <p>SAS Nagar, Punjab</p>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black">Contact Info</h3>
            <div className="text-gray-600 text-sm space-y-2">
              <p>+91 7889162885</p>
              <a href="letsplay@courtline.club">letsplay@courtline.club</a>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-12 pt-8 border-t border-gray-100">
          <div className="flex flex-wrap justify-center lg:justify-end gap-6 lg:gap-8">
            {footerLinks.main.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-gray-600 hover:text-[#81C448] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="text-center">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} CourtLine. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
