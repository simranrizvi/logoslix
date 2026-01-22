"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket, ArrowRight, ArrowDown } from "lucide-react";

const steps = [
  { step: "01", title: "Discover", desc: "We align with your vision to map out a winning strategy.", icon: Search },
  { step: "02", title: "Design", desc: "Elegant, intuitive interfaces crafted for impact.", icon: PenTool },
  { step: "03", title: "Develop", desc: "Robust, future-ready code built with precision.", icon: Code },
  { step: "04", title: "Launch", desc: "Go live with confidence—optimized and supported.", icon: Rocket },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.2 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

const arrowAnim = { animate: { x: [0, 10, 0], opacity: [0.5, 1, 0.5], transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" } } };
const arrowAnimVertical = { animate: { y: [0, 10, 0], opacity: [0.5, 1, 0.5], transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" } } };

export default function ProcessSection() {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 px-4 bg-gradient-to-b from-white to-gray-50 overflow-visible">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-gray-900">
            How We <span className="bg-gradient-to-r from-[#f58b10] to-[#ff6b35] bg-clip-text text-transparent">Work</span>
          </h2>
          <p className="max-w-xl mx-auto mt-4 text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
            A refined process: transparent, efficient, and results-driven.
          </p>
        </motion.div>

        {/* Process Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div key={index} variants={item} className="relative flex flex-col items-center">
                
                {/* Step Card */}
                <div className="relative w-full max-w-[220px] group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#f58b10]/20 to-[#ff6b35]/20 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col items-center">
                    
                    {/* Icon */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#f58b10] to-[#ff6b35] flex items-center justify-center text-white mb-3 sm:mb-4">
                      <Icon size={20} className="sm:text-[28px]" />
                    </div>

                    {/* Step Number */}
                    <span className="block text-xs sm:text-sm font-bold tracking-widest text-[#f58b10] mb-1">
                      STEP {step.step}
                    </span>

                    {/* Title */}
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 text-center">{step.title}</h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-500 text-center leading-relaxed">{step.desc}</p>
                  </div>
                </div>

                {/* Horizontal Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <motion.div
                    animate={arrowAnim.animate}
                    className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-[#f58b10]"
                  >
                    <ArrowRight size={20} />
                  </motion.div>
                )}

                {/* Vertical Arrow (Mobile) */}
                {index < steps.length - 1 && (
                  <motion.div
                    animate={arrowAnimVertical.animate}
                    className="md:hidden mt-6 flex justify-center text-[#f58b10]"
                  >
                    <ArrowDown size={20} />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
