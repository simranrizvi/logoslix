"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[110vh]  flex items-center justify-center overflow-hidden">
      
      {/* ===== Background Image with Black Overlay ===== */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/ChatGPT Image Jan 13, 2026, 12_22_25 AM.png"
          alt="Digital Background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20 "></div>
      </div>

      {/* ===== Content ===== */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-md"
          >
            <span className="text-orange-500 text-[11px] font-bold tracking-[3px] uppercase">
              Digital Excellence
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold !text-white mb-6 leading-tight"
          >
            Build Your Digital <span className="text-orange-500"> Identity</span>
            <br />
            With Logoslix Solution
          </motion.h1>

          {/* Sub Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-gray-300 text-base md:text-lg mb-10 max-w-2xl"
          >
            A full-service digital agency specializing in modern web solutions,
            creative branding, and data-driven marketing strategies.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <button className="px-8 py-3.5 bg-orange-500 hover:bg-orange-600 text-black font-bold rounded-lg transition flex items-center gap-2">
              Start a Project
              <ArrowRight size={18} />
            </button>

            <button className="flex items-center gap-3 text-white font-semibold hover:text-orange-500 transition group">
              <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-orange-500">
                <Play size={14} fill="white" className="ml-1" />
              </div>
              Watch Showreel
            </button>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-[1px] h-12 bg-gradient-to-b from-orange-500 to-transparent"></div>
        <span className="text-[10px] text-white tracking-widest uppercase">
          Scroll
        </span>
      </div>

    </section>
  );
};

export default HeroSection;
