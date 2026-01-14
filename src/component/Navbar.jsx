"use client";

import React, { useState } from "react";
import { Phone, Menu } from "lucide-react";
import Image from "next/image";

const Navbar = () => {
  const [active, setActive] = useState("Home");

  const navItems = ["Home", "Pages", "Services", "Projects", "Blog", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4">
      <div className="max-w-7xl mx-auto">
        <div
          className="
            px-6 py-3
            flex items-center justify-between
            bg-white/80 backdrop-blur-xl
            rounded-2xl
            border border-gray-100
            shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)]
            transition-all duration-300
            hover:shadow-[0_6px_25px_-5px_rgba(0,0,0,0.08)]
          "
        >
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Logoslix Solution"
              width={40}
              height={40}
              priority
              className="object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setActive(item)}
                className={`group relative text-[14px] font-bold tracking-widest transition-all duration-300
                  ${
                    active === item
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-[#F98E20] to-[#FF6B35]"
                      : "text-gray-700 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r from-[#F98E20] to-[#FF6B35]"
                  }
                `}
              >
                {item}

                {/* Underline */}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#F98E20] to-[#FF6B35] transition-all duration-300 ease-out
                    ${
                      active === item
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }
                  `}
                />
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-5">
            {/* Call Info */}
            <div className="hidden lg:flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-gradient-to-br from-[#FFF4E6] to-[#FFECD9] text-[#F98E20]">
                <Phone size={16} strokeWidth={1.8} />
              </div>
              <div className="text-right leading-tight">
                <span className="block text-[9px] text-gray-500 uppercase tracking-widest font-medium">
                  Call Anytime
                </span>
                <span className="block text-sm font-bold text-gray-900">
                  +92-34758373
                </span>
              </div>
            </div>

            {/* Mobile Menu */}
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-800 transition-colors">
              <Menu size={22} strokeWidth={1.8} />
            </button>

            {/* CTA */}
            <button className="hidden md:block px-4 py-2 bg-gradient-to-r from-[#F98E20] to-[#FF6B35] text-white text-xs font-bold rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
