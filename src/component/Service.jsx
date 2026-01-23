"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe, Activity } from "lucide-react";

const services = [
  {
    icon: <Code2 className="w-10 h-10 text-white" />,
    title: "Creative & Strategic Solutions",
    desc: "We deliver modern design and data-driven digital strategies that help brands grow and succeed. Every project is carefully planned to align with your business goals and target audience.",
    iconBg: "bg-[#f58b10] w-16 h-16 flex items-center justify-center", // Assuming primary is your orange
  },
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Quality-Driven Results",
    desc: "We focus on high-quality designs, clean and scalable code, and on-time project delivery. Client satisfaction and long-term results are at the core of everything we do.",
    iconBg: "bg-[#f58b10] w-16 h-16 flex items-center justify-center",
  },
  {
    icon: <Activity className="w-10 h-10 text-white" />,
    title: "Innovation & Growth",
    desc: "By leveraging the latest technologies, trends, and creative ideas, we help your business stand out in the digital landscape, attract the right audience, and achieve measurable growth.",
    iconBg: "bg-[#f58b10] w-16 h-16 flex items-center justify-center",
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
              className="relative overflow-hidden bg-white shadow-md rounded-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-gray-100"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Content Area */}
              <div className="relative p-6 sm:p-7 lg:p-8 py-8 flex flex-col h-full z-20">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 lg:gap-6 mb-4">
                  {/* Icon */}
                  <div className={`flex-shrink-0 ${service.iconBg} rounded-lg shadow-sm`}>
                    {service.icon}
                  </div>

                  {/* Heading - Removed group-hover:text-white */}
                  <h3 className="text-lg sm:text-xl lg:text-[20px] font-bold text-gray-800">
                    {service.title}
                  </h3>
                </div>

                {/* Description - Removed group-hover:text-white */}
                <p className="text-sm sm:text-base lg:text-[14px] text-gray-600 leading-relaxed">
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