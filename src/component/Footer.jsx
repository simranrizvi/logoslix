"use client";

import React from "react";
import { Mail, MapPin, Phone, Send, ChevronsUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0f0b1d] text-white pt-16 md:pt-20 pb-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Logo + Newsletter */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-6">
              <div className="w-10 h-10">
                <img
                  src="/logo.png"
                  alt="LogoSlix Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">LogoSlix</h2>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm mx-auto sm:mx-0">
             Empowering brands with cutting-edge digital solutions, design excellence,
  and measurable growth.
            </p>

            <div className="relative max-w-sm mx-auto sm:mx-0">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-white text-gray-800 py-3.5 px-4 pr-14 rounded-md focus:outline-none text-sm"
              />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#ff6900] p-2 rounded-md hover:bg-[#e65f00] transition">
                <Send size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Quick Link */}
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold mb-6">Quick Link</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              {["Features", "Pricing Plan", "Best Program", "Press Kit"].map(
                (item) => (
                  <li
                    key={item}
                    className="hover:text-[#ff6900] transition cursor-pointer"
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold mb-6">Company</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              {["About", "Team Member", "Reviews", "Latest News"].map((item) => (
                <li
                  key={item}
                  className="hover:text-[#ff6900] transition cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold mb-6">Contact</h3>
            <ul className="space-y-6 max-w-sm mx-auto sm:mx-0">
              <li className="flex items-start justify-center sm:justify-start gap-4">
                <MapPin className="text-[#ff6900]" size={20} />
                <span className="text-gray-400 text-sm">
                  55 Main Street, 2nd block Melbourne, Australia
                </span>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-4">
                <Mail className="text-[#ff6900]" size={20} />
                <span className="text-gray-400 text-sm">
                  Support@gmail.com
                </span>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-4">
                <Phone className="text-[#ff6900]" size={20} />
                <span className="text-gray-400 text-sm">
                  +000 (123) 44 55
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800/50 pt-10 flex flex-col items-center gap-6 relative">
          <button
            onClick={scrollToTop}
            className="bg-[#ff6900] p-3 rounded-md hover:bg-[#e65f00] transition transform hover:-translate-y-1 shadow-xl"
          >
            <ChevronsUp className="text-white" size={24} />
          </button>

          <p className="text-gray-500 text-xs text-center">
            © 2026 DigiPlus. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
