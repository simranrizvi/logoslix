"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Smartphone,
  Paintbrush,
  Monitor,
  LineChart,
  Globe,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Web Development & App Development",
    Icon: Code,
    description: "Building engaging websites and App that mirror your brand's essence.",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop",
  },
 
  {
    title: "Graphic Design",
    Icon: Paintbrush,
    description: "Strategic design guidance for efficient business growth.",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
  },
 
  {
    title: "Digital Advertising",
    Icon: LineChart,
    description: "Data-driven marketing strategies to grow your presence.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  {
    title: "Social Media Management",
    Icon: LineChart,
    description: "Data-driven marketing strategies to grow your presence.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  

];

// Animation Variants
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function ServicesSection() {
  return (
    <section className="relative py-24 px-4 bg-gray-50">
      <div className="max-w-[90%] mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
         
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
            What We <span className="text-[#f58b10] ">Offer</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-gray-600 text-lg">
            Smart, scalable and creative solutions built to grow modern businesses.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map(({ title, Icon, description, img }, i) => (
            <motion.div
              key={i}
              variants={card}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover grayscale"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7 }}
                />
                <div className="absolute inset-0 bg-black/30"></div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 6, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="absolute top-6 left-6 w-16 h-16 bg-[#f58b10]  rounded-lg flex items-center justify-center text-white shadow-xl z-10"
                >
                  <Icon size={32} />
                </motion.div>

                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <h3 className="text-xl font-bold text-white">{title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {description}
                </p>
                <button className="flex items-center gap-2 text-gray-500 hover:text-[#f58b10] font-semibold text-sm transition-colors">
                  READ MORE
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
