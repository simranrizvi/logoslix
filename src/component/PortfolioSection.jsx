"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Portfolio = () => {
  const [filter, setFilter] = useState("LOGO");

  const categories = ["LOGO", "BUSINESS_CARD", "WORDPRESS"];

  const projects = [
    // LOGO
    { id: 1, title: "Creative Logo Design", tags: "Logo Branding", category: "LOGO", img: "homeimg/logo1.webp" },
    { id: 2, title: "Modern Logo", tags: "Minimal Logo", category: "LOGO", img: "homeimg/logo7.webp" },
    { id: 3, title: "Luxury Brand Logo", tags: "Premium Branding", category: "LOGO", img: "homeimg/logo3.webp" },
    { id: 4, title: "Startup Logo", tags: "Business Identity", category: "LOGO", img: "homeimg/logo4.webp" },
    { id: 5, title: "Corporate Logo", tags: "Professional Logo", category: "LOGO", img: "homeimg/logo5.webp" },
    { id: 6, title: "Corporate Logo", tags: "Professional Logo", category: "LOGO", img: "homeimg/logo8 (1).webp" },

    // WORDPRESS
    { id: 7, title: "WordPress Business Website", tags: "WordPress Website", category: "WORDPRESS", img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=500" },
    { id: 8, title: "E-commerce WordPress", tags: "WooCommerce Store", category: "WORDPRESS", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500" },

    // BUSINESS CARD
    { id: 9, title: "Professional Business Card", tags: "Business Card Design", category: "BUSINESS_CARD", img: "https://images.unsplash.com/photo-1607083206173-0a8f45bbf9c2?w=500" },
    { id: 10, title: "Minimal Business Card", tags: "Clean Design", category: "BUSINESS_CARD", img: "https://images.unsplash.com/photo-1616628182504-8e16f5b1b845?w=500" },
  ];

  const filteredProjects = projects.filter(item => item.category === filter);

  return (
    <section className="py-10 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-black mb-4">
            Our <span className="text-[#ff6900]">Portfolio</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg ">
            Explore some of our recent projects and creative work across multiple domains.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 sm:mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 sm:px-6 py-2 sm:py-2.5 text-[11px] sm:text-[12px] font-bold tracking-widest border rounded transition-all
                ${filter === cat
                  ? "bg-[#f58b10] text-white border-[#f58b10]"
                  : "bg-white text-gray-500 border-gray-200 hover:text-[#f58b10] hover:border-[#f58b10]"}`
              }
            >
              {cat.replace("_", " ")}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer rounded-lg overflow-hidden shadow-lg hover:shadow-2xl bg-white"
              >
                {/* Image */}
                <div className="relative h-64 sm:h-72 md:h-80 lg:h-64 xl:h-72 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-6 text-center transition-all duration-300 group-hover:bg-[#f58b10]">
                  <h3 className="text-lg sm:text-xl font-bold mb-1 text-gray-800 group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="text-[13px] sm:text-sm text-gray-400 group-hover:text-white/90">
                    {item.tags}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
