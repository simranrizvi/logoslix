"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe, Activity } from "lucide-react";

const services = [
  {
    icon: <Code2 className="w-10 h-10 text-white" />,
    title: "Creative & Strategic Solutions",
    desc: "We deliver modern design and data-driven digital strategies that help brands grow and succeed. Every project is carefully planned to align with your business goals and target audience.",
    bgImage: "url('/shape-1.webp')",
    iconBg: "bg-primary w-16 h-16 flex items-center justify-center",
  },
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Quality-Driven Results",
    desc: "We focus on high-quality designs, clean and scalable code, and on-time project delivery. Client satisfaction and long-term results are at the core of everything we do.",
    bgImage: "url('/shape-1.webp')",
    iconBg: "bg-primary w-16 h-16 flex items-center justify-center",
  },
  {
    icon: <Activity className="w-10 h-10 text-white" />,
    title: "Innovation & Growth",
    desc: "By leveraging the latest technologies, trends, and creative ideas, we help your business stand out in the digital landscape, attract the right audience, and achieve measurable growth.",
    bgImage: "url('/shape-1.webp')",
    iconBg: "bg-primary w-16 h-16 flex items-center justify-center",
  },
];

const Service = () => {
  return (
    <section className="pb-20 lg:pb-20 -mt-10 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden shadow-lg bg-white group rounded-lg lg:rounded-none"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Background Image - same behavior everywhere */}
              <div
                className="absolute inset-0 bg-cover bg-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out z-0"
                style={{ backgroundImage: service.bgImage }}
              />

              {/* Dark overlay on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 bg-black/50" />

              {/* Content */}
              <div className="relative p-6 sm:p-7 lg:p-8 py-5 sm:py-6 lg:py-6 flex flex-col h-full z-20">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 lg:gap-6 mb-4 sm:mb-5 lg:mb-6">
                  {/* Icon */}
                  <div
                    className={`flex-shrink-0 ${service.iconBg} group-hover:bg-opacity-90 transition-all duration-500 rounded-full sm:rounded-none`}
                  >
                    {service.icon}
                  </div>

                  {/* Heading */}
                  <h3 className="text-lg sm:text-xl lg:text-[20px] font-bold text-gray-700 group-hover:text-white transition-colors duration-500">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base lg:text-[14px] text-accent group-hover:text-white/90 transition-colors duration-500 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;