"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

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
  }
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Ek ke baad ek card ayega
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 50 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 12 }
  },
};

const Testimonials = () => {
  return (
    <section className="py-20 bg-[#0a0a0a] overflow-hidden"> {/* Darker BG for VIP look */}
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#ff6900] font-bold tracking-[0.3em] uppercase text-[10px] mb-4">Client Reviews</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Trust from our <span className="text-[#ff6900]">Partners</span>
          </h2>
          <div className="flex justify-center mt-6 gap-1">
            <motion.div 
               animate={{ width: [0, 60, 40] }} 
               transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
               className="h-1 bg-[#ff6900] rounded-full"
            />
          </div>
        </motion.div>

        {/* Animated Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: "0px 20px 50px rgba(255, 105, 0, 0.2)" 
              }}
              className="relative bg-[#151515] border border-white/5 p-8 rounded-3xl group overflow-hidden"
            >
              {/* Floating Quote Icon */}
              <div className="absolute -top-4 -right-4 bg-[#ff6900] p-4 rounded-2xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                <Quote size={20} className="text-white fill-white" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-[#ff6900] text-[#ff6900]" />
                ))}
              </div>

              {/* Feedback Content */}
              <p className="text-gray-300 text-sm leading-relaxed mb-8 min-h-[60px]">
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
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-[#151515] rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-bold text-white text-md tracking-wide">
                    {item.name}
                  </h4>
                  <p className="text-[#ff6900] text-[10px] font-bold uppercase tracking-wider italic">
                    {item.role}
                  </p>
                </div>
              </div>

              {/* Glass Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff6900]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;