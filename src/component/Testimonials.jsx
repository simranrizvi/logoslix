"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Alex Stanton",
    role: "CEO at NextLevel",
    content: "The attention to detail in their projects is unmatched. Our conversion rate increased by 40%!",
    img: "https://i.pravatar.cc/150?u=1"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Marketing Director",
    content: "Working with DigiPlus was a breeze. They understood our brand identity perfectly.",
    img: "https://i.pravatar.cc/150?u=2"
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Founder of TechFlow",
    content: "Fast delivery and top-tier design quality. Highly recommended for any serious business.",
    img: "https://i.pravatar.cc/150?u=3"
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Product Manager",
    content: "The team exceeded our expectations. Their creative approach solved our biggest UI hurdles.",
    img: "https://i.pravatar.cc/150?u=4"
  },
  {
    id: 5,
    name: "David Wilson",
    role: "Tech Lead",
    content: "Implementation was seamless. The code quality is clean and the design is world-class.",
    img: "https://i.pravatar.cc/150?u=5"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Responsive logic: 3 cards on desktop, 1 on mobile
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1 >= testimonials.length - 2 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 3 : prev - 1));
  };

  return (
    <section className="py-20 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative">
        
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#f58b10] font-bold tracking-[0.3em] uppercase text-[10px] mb-4">Client Reviews</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Trust from our <span className="text-[#f58b10]">Partners</span>
          </h2>
         
        </motion.div>

        {/* Carousel Container */}
        <div className="relative group">
          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 z-10">
            <button 
              onClick={prevSlide}
              className="p-3 rounded-full bg-[#151515] border border-white/10 text-white hover:bg-[#f58b10] transition-all duration-300 group"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          
          <div className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 z-10">
            <button 
              onClick={nextSlide}
              className="p-3 rounded-full bg-[#151515] border border-white/10 text-white hover:bg-[#f58b10] transition-all duration-300 group"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Cards Wrapper */}
          <div className="overflow-hidden py-2 px-2">
            <motion.div 
              className="flex gap-6"
              animate={{ x: `calc(-${currentIndex * (100 / 3)}% )` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{ width: '100%' }}
            >
              {testimonials.map((item) => (
                <motion.div
                  key={item.id}
                  className="min-w-[100%] md:min-w-[calc(33.333%-16px)] relative bg-[#151515] border border-white/5 p-8 rounded-3xl group overflow-hidden"
                  whileHover={{ y: -10 }}
                >
                  {/* Floating Quote Icon */}
                  <div className="absolute -top-4 -right-4 bg-[#f58b10] p-4 rounded-2xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                    <Quote size={20} className="text-white fill-white" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-[#f58b10] text-[#f58b10]" />
                    ))}
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-8 min-h-[80px]">
                    "{item.content}"
                  </p>

                  {/* Profile Section */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-12 h-12 rounded-2xl object-cover ring-2 ring-[#ff6900]/30"
                      />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#f58b10] border-2 border-[#151515] rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-md tracking-wide">{item.name}</h4>
                      <p className="text-[#f58b10] text-[10px] font-bold uppercase tracking-wider italic">{item.role}</p>
                    </div>
                  </div>

                  {/* Glass Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ff6900]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Dots Indicator (Fast loading) */}
        <div className="flex justify-center mt-10 gap-2">
          {[0, 1, 2].map((dot) => (
            <div 
              key={dot}
              className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === dot ? "w-8 bg-[#f58b10]" : "w-2 bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;