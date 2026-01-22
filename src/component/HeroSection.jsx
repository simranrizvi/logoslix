"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[90vh] sm:min-h-[100vh] lg:h-[110vh] flex items-center justify-center overflow-hidden pt-16 sm:pt-20 lg:pt-0">
      
      {/* ===== Background Image with Black Overlay ===== */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80"
          alt="Digital Background"
          fill
          priority
          className="object-cover brightness-[0.85]"
        />
        <div className="absolute inset-0 bg-black/50 sm:bg-black/45 lg:bg-black/40"></div>
      </div>

      {/* ===== Content ===== */}
      <div className="container mx-auto px-5 sm:px-8 lg:px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          
          {/* Badge */}
         <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
  className="mb-4 sm:mb-6 px-3 sm:px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-md"
>
  <span className="hidden sm:inline-block text-orange-500 text-[10px] sm:text-[11px] md:text-xs font-bold tracking-[2px] sm:tracking-[3px] uppercase">
    Digital Excellence
  </span>
</motion.div>

          {/* Heading - added better line-height & responsive sizing */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 sm:mb-6 leading-[1.15] tracking-tight"
          >
            Build Your Digital <span className="text-orange-500">Identity</span>
            <br className="hidden sm:block" />
            With Logoslix Solution
          </motion.h1>

          {/* Sub Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-gray-200 sm:text-gray-300 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-xl lg:max-w-2xl leading-relaxed"
          >
            A full-service digital agency specializing in modern web solutions,
            creative branding, and data-driven marketing strategies.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
          >
            <Link href="/contact">
              <button className="px-7 sm:px-8 py-3 sm:py-3.5 bg-orange-500 text-black font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 hover:opacity-90 hover:gap-3 group active:scale-95 w-full sm:w-auto min-w-[180px]">
                Start a Project
                <ArrowRight 
                  size={18} 
                  className="group-hover:translate-x-1 transition-transform" 
                />
              </button>
            </Link>

            <button className="flex items-center gap-3 text-white font-semibold hover:text-orange-500 transition group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/40 flex items-center justify-center group-hover:border-orange-500 transition-colors">
                <Play size={14} fill="white" className="ml-0.5 sm:ml-1" />
              </div>
              Watch Showreel
            </button>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator - hidden on very small screens */}
      <div className="hidden sm:flex absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-50">
        <div className="w-[1px] h-10 sm:h-12 bg-gradient-to-b from-orange-500 to-transparent"></div>
        <span className="text-[9px] sm:text-[10px] text-white tracking-widest uppercase">
          Scroll
        </span>
      </div>

    </section>
  );
};

export default HeroSection;