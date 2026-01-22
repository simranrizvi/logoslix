"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  { id: 1, name: "Alex Stanton", role: "CEO at NextLevel", content: "The attention to detail in their projects is unmatched. Our conversion rate increased by 40%!", img: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "Sarah Jenkins", role: "Marketing Director", content: "Working with DigiPlus was a breeze. They understood our brand identity perfectly.", img: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "Michael Chen", role: "Founder of TechFlow", content: "Fast delivery and top-tier design quality. Highly recommended for any serious business.", img: "https://i.pravatar.cc/150?u=3" },
  { id: 4, name: "Emily Davis", role: "Product Manager", content: "The team exceeded our expectations. Their creative approach solved our biggest UI hurdles.", img: "https://i.pravatar.cc/150?u=4" },
  { id: 5, name: "David Wilson", role: "Tech Lead", content: "Implementation was seamless. The code quality is clean and the design is world-class.", img: "https://i.pravatar.cc/150?u=5" },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Determine number of visible slides based on screen width
  const getVisibleCount = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3; // lg
      if (window.innerWidth >= 640) return 2;  // sm/md
    }
    return 1; // mobile
  };

  const nextSlide = () => {
    const visible = getVisibleCount();
    setCurrentIndex((prev) => (prev + 1 >= testimonials.length ? 0 : prev + 1));
  };

  const prevSlide = () => {
    const visible = getVisibleCount();
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const getTranslateX = () => {
    const visible = getVisibleCount();
    return -(currentIndex * (100 / visible));
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#f58b10] font-bold tracking-[0.3em] uppercase text-[10px] mb-4">Client Reviews</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-white leading-tight">
            Trust from our <span className="text-[#f58b10]">Partners</span>
          </h2>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Arrows */}
          <button onClick={prevSlide} className="absolute top-1/2 -left-6 md:-left-12 -translate-y-1/2 z-10 p-3 rounded-full bg-[#151515] border border-white/10 text-white hover:bg-[#f58b10] transition-all duration-300">
            <ChevronLeft size={24} />
          </button>

          <button onClick={nextSlide} className="absolute top-1/2 -right-6 md:-right-12 -translate-y-1/2 z-10 p-3 rounded-full bg-[#151515] border border-white/10 text-white hover:bg-[#f58b10] transition-all duration-300">
            <ChevronRight size={24} />
          </button>

          {/* Cards Wrapper */}
          <div className="overflow-hidden">
            <motion.div 
              className="flex gap-6"
              animate={{ x: `${getTranslateX()}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((item, idx) => (
                <motion.div
                  key={item.id}
                  className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] relative bg-[#151515] border border-white/5 p-6 sm:p-8 rounded-3xl group overflow-hidden"
                  whileHover={{ y: -5 }}
                >
                  {/* Quote Icon */}
                  <div className="absolute -top-3 -right-3 bg-[#f58b10] p-3 rounded-2xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                    <Quote size={20} className="text-white" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-[#f58b10] text-[#f58b10]" />)}
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base mb-6 min-h-[80px]">
                    "{item.content}"
                  </p>

                  {/* Profile */}
                  <div className="flex items-center gap-3">
                    <img src={item.img} alt={item.name} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-[#ff6900]/30" />
                    <div>
                      <h4 className="text-white font-bold text-md sm:text-lg">{item.name}</h4>
                      <p className="text-[#f58b10] text-[10px] sm:text-[11px] font-bold uppercase italic">{item.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-8 gap-2">
          {testimonials.map((_, idx) => (
            <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === idx ? "w-8 bg-[#f58b10]" : "w-2 bg-white/20"}`}></div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
