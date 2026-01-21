"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from "next/link";
import { ArrowRight, Award, Star, Trophy, Medal, CheckCircle  } from 'lucide-react';

const AboutUsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <section className="py-16 bg-white overflow-visible">
      <div className="container max-w-[90%] mx-auto px-6 grid md:grid-cols-2 gap-16">
        
        {/* Left Side: Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col justify-start max-w-xl"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-4xl font-bold text-black leading-tight mb-6"
          >
            We Are The Architects Of Your <span className="text-[#f58b10] ">Digital Success.</span>
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="text-gray-600 text-[16px] leading-relaxed mb-6"
          >
            We craft data-driven digital strategies tailored to your business goals for maximum online visibility and performance. Our expert team delivers high-quality designs, clean code, and scalable digital solutions that elevate your brand.
          </motion.p>

          <motion.ul 
  variants={containerVariants} 
  className="space-y-4 mb-8"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
>
  {[
    { icon: Star, text: "Developing SEO-optimized websites that drive organic traffic." },
    { icon: Trophy, text: "Boosting engagement, visibility, and business growth through smart strategies." },
    { icon: Medal, text: "Award-winning designs and strategies for digital success." },
    { icon: CheckCircle, text: "Proven results that drive measurable business growth." }
  ].map((item, index) => (
    <motion.li 
      key={index}
      variants={itemVariants} 
      className="flex items-center gap-3 text-gray-600 text-[15px] "
    >
      <item.icon size={20} className="text-[#F98E20] fill-[#F98E20]/20" />
      {item.text}
    </motion.li>
  ))}
</motion.ul>


         <Link href="/about" passHref>
  <motion.a
    variants={itemVariants}
    className="group relative px-8 py-3 bg-[#f58b10] text-white font-bold rounded flex items-center gap-3 overflow-hidden shadow-lg hover:pr-12 transition-all active:scale-95"
  >
    Learn More
    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
  </motion.a>
</Link>
        </motion.div>

        {/* Right Side: Animated VIP Images */}
        <div className="relative h-[550px] w-full flex items-center justify-center">
          {/* Main Large Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
            className="absolute z-10 w-[80%] h-[80%] rounded-tl-[80px] rounded-br-[80px] rounded-md overflow-hidden shadow-2xl border-4 border-white"
          >
            <Image
              src="/campaign-creators-gMsnXqILjp4-unsplash.webp"
              alt="Team Meeting"
              fill
              className="object-cover hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          {/* Floating Small Image 1 (Top Right) */}
          <motion.div 
            initial={{ opacity: 0, y: -50, x: 50 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
            className="absolute -top-10 right-0 w-[160px] h-[160px] bg-black rounded-full overflow-hidden shadow-xl border-4 border-[#F98E20]"
          >
             <Image
               src="/austin-distel-tLZhFRLj6nY-unsplash.webp"
               alt="Data Analytics"
               fill
               className="object-cover opacity-80"
             />
          </motion.div>

          {/* Floating Small Image 2 (Bottom Left) */}
          <motion.div 
            initial={{ opacity: 0, y: 50, x: -50 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
            className="absolute -bottom-10 left-0 w-[180px] h-[120px] bg-[#f58b10]  rounded-lg overflow-hidden shadow-xl border-4 border-white"
          >
             <Image
               src="/will-francis-r02wxT3-PYw-unsplash.webp"
               alt="Creative Process"
               fill
               className="object-cover"
             />
          </motion.div>
          
          {/* Decorative Dotted Border (Animated) */}
          <motion.div 
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
            viewport={{ once: true, amount: 0.5 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <svg width="100%" height="100%" viewBox="0 0 500 500" className="opacity-30">
              <path 
                d="M 100 0 A 100 100 0 0 1 200 100 V 400 A 100 100 0 0 1 300 500 H 400 A 100 100 0 0 1 500 400 V 100 A 100 100 0 0 1 400 0 Z"
                fill="none"
                stroke="#F98E20"
                strokeWidth="2"
                strokeDasharray="10 10"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
