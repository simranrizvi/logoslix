"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Portfolio = () => {
  const [filter, setFilter] = useState("SHOW ALL");

  const categories = [
    "SHOW ALL",
    "BRANDING",
    "GRAPHICS",
    "WORDPRESS",
    "BUSINESS",
    "PHOTOGRAPHY",
  ];

  const projects = [
    {
      id: 1,
      title: "Clip Art and Illustrations",
      tags: "Branding, Graphics, Show All, and Wordpress",
      category: "BRANDING",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500",
    },
    {
      id: 2,
      title: "Shopify App Store",
      tags: "Branding, Graphics, Show All, and Wordpress",
      category: "WORDPRESS",
      img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=500",
    },
    {
      id: 3,
      title: "Digital Marketing",
      tags: "Branding, Business, Show All, and Wordpress",
      category: "GRAPHICS",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500",
    },
    {
      id: 4,
      title: "Creative Branding",
      tags: "Branding, Graphics, Show All",
      category: "BRANDING",
      img: "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?w=500",
    },
    {
      id: 5,
      title: "E-commerce Build",
      tags: "Wordpress, Business",
      category: "WORDPRESS",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500",
    },
  ];

  // Filtering Logic
  const filteredProjects =
    filter === "SHOW ALL"
      ? projects.slice(0, 3)
      : projects.filter((p) => p.category === filter).slice(0, 3);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
        
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Look at our <span className="text-[#ff6900]">projects</span> 
          </h2>
          <div className="flex justify-center items-center gap-1">
            
            <div className="w-1.5 h-[2px] bg-gray-300"></div>
            <div className="w-1.5 h-[2px] bg-gray-300"></div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 text-[11px] font-bold tracking-widest border transition-all
                ${
                  filter === cat
                    ? "bg-[#f58b10]  text-white border-[#f58b10] "
                    : "bg-white text-gray-500 border-gray-100 shadow-sm hover:border-[#f58b10]  hover:text-[#f58b10] "
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid with Framer Motion Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}

                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group cursor-pointer shadow-lg bg-white"
              >
                {/* Top: Image Area */}
                <div className="relative h-72 w-full overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 border border-[#f58b10]  flex items-center justify-center text-[#f58b10]  text-2xl font-light bg-black/10">
                      +
                    </div>
                  </div>
                </div>

                {/* Bottom: Text Area - Hover pe green hoga */}
                <div className="p-8 text-center transition-colors duration-300 group-hover:bg-[#f58b10] ">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 transition-colors duration-300 group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-gray-400 leading-relaxed transition-colors duration-300 group-hover:text-white/90">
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
