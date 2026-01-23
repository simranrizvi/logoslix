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
import Link from "next/link";

const services = [
  {
    title: "Web Development & Web Content",
    Icon: Code,
    description:
      "Modern websites and web content crafted to reflect your brand and drive results.",
    link: "/services/website",
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop",
  },
  {
    title: "Graphic Design",
    Icon: Paintbrush,
    description: "Strategic design guidance for efficient business growth.",
    link: "/services/logo",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
  },
  {
    title: "Digital Marketing",
    Icon: LineChart,
    description: "Data-driven marketing strategies to grow your presence.",
    link: "/services/degital-marketing",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  {
    title: "Social Media Management",
    Icon: LineChart,
    description: "Data-driven marketing strategies to grow your presence.",
    link: "/services/social-media-marketing",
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
    <section className="relative py-10 sm:py-20 md:py-24 px-4 bg-gray-50">
      <div className="max-w-[90%] mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-20"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-black">
            What We <span className="text-[#f58b10]">Offer</span>
          </h2>
          <p className="max-w-2xl mx-auto mt-3 text-gray-600 text-sm sm:text-base md:text-lg">
            Smart, scalable and creative solutions built to grow modern
            businesses.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {services.map(({ title, Icon, description, img, link }, i) => (
            <motion.div
              key={i}
              variants={card}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl flex flex-col transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-48 sm:h-52 md:h-56 overflow-hidden">
                <motion.img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 6, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="absolute top-4 sm:top-6 left-4 sm:left-6 w-14 h-14 sm:w-16 sm:h-16 bg-[#f58b10] rounded-lg flex items-center justify-center text-white shadow-xl z-10"
                >
                  <Icon size={24} className="sm:text-[32px]" />
                </motion.div>

                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 z-10">
                  <h3 className="text-lg sm:text-xl font-bold text-white line-clamp-2">
                    {title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4 line-clamp-3">
                  {description}
                </p>
                {link ? (
                  <Link href={link} className="mt-auto">
                    <button className="flex items-center cursor-pointer gap-2 text-gray-500 hover:text-[#f58b10] font-semibold text-sm sm:text-base w-full justify-center">
                      READ MORE
                      <ArrowRight size={16} className="sm:w-4 sm:h-4" />
                    </button>
                  </Link>
                ) : null}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
