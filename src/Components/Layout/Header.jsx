// components/Header.jsx
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("HOME");
  const location = useLocation();

  const navigationLinks = [
    { name: "HOME", href: "/home" },
    { name: "ABOUT US", href: "/about-us" },
    { name: "EVENTS", href: "/events" },
    { name: "PRO-SHOP", href: "/shop" },
    { name: "MEMBERSHIP PROGRAM", href: "/membership-program" },
  ];

  // Set active link based on current route
  useEffect(() => {
    const currentPath = location.pathname;

    // Check if we're on book-a-court route - hide all active states
    if (currentPath === "/book-a-court") {
      setActiveLink("");
      return;
    }

    const currentLink = navigationLinks.find(
      (link) => link.href === currentPath
    );

    if (currentLink) {
      setActiveLink(currentLink.name);
    } else {
      if (currentPath === "/" || currentPath === "/home") {
        setActiveLink("HOME");
      }
    }
  }, [location.pathname]);

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <nav className="mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/">
            <div className="flex-shrink-0 flex items-center">
              <img
                src="/Logo.svg"
                alt="CourtLine Logo"
                className="h-6 w-auto"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-12">
              {navigationLinks.map((link) => (
                <div key={link.name} className="relative group">
                  <Link to={link.href}>
                    <div
                      onClick={() => setActiveLink(link.name)}
                      className="cursor-pointer h-5 overflow-hidden relative"
                    >
                      {/* Text container with slower, reduced scroll effect */}
                      <div className="transition-transform duration-500 ease-out group-hover:-translate-y-4">
                        {/* Original text */}
                        <div
                          className={`text-sm font-medium tracking-wide h-5 flex items-center ${
                            activeLink === link.name
                              ? "text-white"
                              : "text-gray-300"
                          }`}
                        >
                          {link.name}
                        </div>
                        {/* Duplicate text that scrolls in from bottom */}
                        <div
                          className={`text-sm font-medium tracking-wide h-5 flex items-center ${
                            activeLink === link.name
                              ? "text-white"
                              : "text-gray-300"
                          }`}
                        >
                          {link.name}
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Active state indicator - Custom Tennis Ball Trail (Exact match to image) */}
                  {activeLink === link.name && (
                    <div className="absolute top-7 left-1/2 transform -translate-x-1/2">
                      <div
                        className="relative flex items-center justify-center"
                        style={{
                          width: `${Math.max(
                            link.name.length * 10 + 24,
                            70
                          )}px`,
                        }}
                      >
                        {/* Three Horizontal Parallel Lines - Thinner with Less Gap */}
                        <div className="absolute left-0 right-4  flex flex-col justify-center space-y-px">
                          {/* Top Line */}
                          <div
                            className="h-px bg-gradient-to-r from-transparent via-[#7DC242] to-[#7DC242]"
                            style={{ width: "100%" }}
                          ></div>
                          {/* Middle Line */}
                          <div
                            className="h-px bg-gradient-to-r from-transparent via-[#7DC242] to-[#7DC242]"
                            style={{ width: "100%" }}
                          ></div>
                          {/* Bottom Line */}
                          <div
                            className="h-px bg-gradient-to-r from-transparent via-[#7DC242] to-[#7DC242]"
                            style={{ width: "100%" }}
                          ></div>
                        </div>

                        {/* Tennis Ball at the End - Closer to Lines */}
                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: "#7DC242" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Book a Court Button */}
          <Link to="/book-a-court">
            <div className="hidden md:flex items-center">
              <button className="flex items-center space-x-3 cursor-pointer bg-white text-black pl-3 pr-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105 shadow-sm group">
                <img
                  src="/Ball.svg"
                  alt="Tennis Ball"
                  className="w-9 h-9 transition-transform duration-500 group-hover:rotate-[120deg]"
                />
                <div className="w-px h-5 bg-gray-300"></div>
                <span className="text-md font-medium tracking-wide">
                  BOOK A COURT
                </span>
              </button>
            </div>
          </Link>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-900 rounded-lg mt-2">
              {navigationLinks.map((link) => (
                <Link to={link.href} key={link.name}>
                  <button
                    onClick={() => {
                      setActiveLink(link.name);
                      setIsMenuOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-3 text-sm font-medium rounded-md transition-colors duration-200 ${
                      activeLink === link.name
                        ? "text-green-400 bg-gray-800"
                        : "text-gray-300 hover:text-white hover:bg-gray-800"
                    }`}
                  >
                    {link.name}
                    {activeLink === link.name && (
                      <div className="inline-block ml-3">
                        <div className="flex items-center space-x-1">
                          <div className="w-4 h-px bg-gradient-to-r from-transparent to-[#7DC242]"></div>
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: "#7DC242" }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </button>
                </Link>
              ))}

              {/* Mobile Book Button */}
              <div className="pt-4">
                <Link to="/book-a-court">
                  <button
                    onClick={() => setIsMenuOpen(false)}
                     className="w-full cursor-pointer flex items-center justify-center space-x-3 bg-white text-black px-4 py-3 rounded-full text-sm font-medium group hover:bg-gray-100 transition-colors duration-200"
                  >
                    <img
                      src="/Ball.svg"
                      alt="Tennis Ball"
                      className="w-5 h-5 transition-transform duration-800 group-hover:rotate-[180deg]"
                    />
                    <div className="w-px h-4 bg-gray-300"></div>
                    <span>BOOK A COURT</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
