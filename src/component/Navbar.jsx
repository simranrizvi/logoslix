"use client";
import React, { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: "Home", route: "/" },
    { name: "Services", route: "/services" },
    { name: "Pricing", route: "/pricing" },
    { name: "About", route: "/about" },
    { name: "Contact", route: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-4 sm:py-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="px-4 py-2 flex items-center justify-between bg-white/80 backdrop-blur-md rounded-[24px]
          border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] transition-all duration-300">

          {/* Logo */}
          <Link href="/" className="flex items-center z-50">
            <Image
              src="/logo.png"
              alt="Logo"
              width={45}
              height={45}
              priority
              className="object-contain hover:rotate-6 transition-transform duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.route}
                onClick={() => setActive(item.name)}
                className={`relative py-1 text-[13px] font-bold uppercase tracking-[0.15em] transition-colors duration-300 group
                  ${active === item.name ? "text-primary" : "text-gray-500 hover:text-primary"}`}
              >
                {item.name}
                <span className={`absolute -bottom-2 left-0 h-[2px] bg-primary transition-all duration-300
                  ${active === item.name ? "w-full" : "w-0 group-hover:w-full"}`} />
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Support Info */}
            <div className="hidden lg:flex items-center gap-3 border-r border-gray-100 pr-6">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone size={18} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Call Support</span>
                <span className="text-[13px] font-black text-foreground tracking-tight">+92-34758373</span>
              </div>
            </div>

            {/* CTA Button */}
            <Link href="/contact" className="hidden md:block">
              <button className="bg-primary text-white px-7 py-3 rounded-xl font-heading font-extrabold text-[11px] uppercase tracking-[0.1em]
                hover:shadow-[0_10px_20px_-8px_rgba(245,139,16,0.4)] hover:-translate-y-0.5 transition-all duration-300 active:scale-95">
                Get Started
              </button>
            </Link>

            {/* Mobile Menu Icon */}
            <button 
              className="md:hidden p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-foreground z-50"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -20 }} 
                transition={{ duration: 0.25 }}
                className="absolute top-full left-0 w-full bg-white shadow-lg rounded-[24px] md:hidden border border-gray-200 overflow-hidden"
              >
                <div className="flex flex-col gap-4 py-6 px-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.route}
                      onClick={() => { setActive(item.name); setMobileOpen(false); }}
                      className={`py-2 text-[14px] font-bold uppercase tracking-wide transition-colors
                        ${active === item.name ? "text-primary" : "text-gray-700 hover:text-primary"}`}
                    >
                      {item.name}
                    </Link>
                  ))}

                  <Link href="/contact">
                    <button className="w-full mt-2 bg-primary text-white py-3 rounded-xl font-bold uppercase tracking-[0.05em] hover:shadow-lg transition-all duration-300">
                      Get Started
                    </button>
                  </Link>

                  <div className="flex items-center gap-3 mt-4 border-t border-gray-100 pt-4">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Phone size={18} strokeWidth={2.5} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Call Support</span>
                      <span className="text-[13px] font-black text-foreground tracking-tight">+92-34758373</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
