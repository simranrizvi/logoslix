"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from "next/link";
import { ArrowRight, Award, Star, Trophy, Medal, CheckCircle } from 'lucide-react';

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

  // Framer Motion + Next.js Link
  const MotionLink = motion(Link);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white overflow-visible">
      <div className="container max-w-[90%] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-15 lg:gap-16 items-center">

          {/* Left Side: Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col justify-center order-2 lg:order-1 max-w-xl mx-auto lg:mx-0"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-black leading-tight mb-5 sm:mb-6 text-center lg:text-left"
            >
              We Are The Architects Of Your <span className="text-[#f58b10]">Digital Success.</span>
            </motion.h2>

            <motion.p 
              variants={itemVariants}
              className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mb-6 text-center lg:text-left"
            >
              We craft data-driven digital strategies tailored to your business goals for maximum online visibility and performance. Our expert team delivers high-quality designs, clean code, and scalable digital solutions that elevate your brand.
            </motion.p>

            <motion.ul 
              variants={containerVariants} 
              className="space-y-4 mb-8 text-center lg:text-left"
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
                  className="flex items-center gap-3 text-gray-600 text-sm sm:text-[15px] justify-center lg:justify-start"
                >
                  <item.icon size={20} className="text-[#F98E20] fill-[#F98E20]/20 flex-shrink-0" />
                  {item.text}
                </motion.li>
              ))}
            </motion.ul>

            <div className="flex justify-center lg:justify-start">
              <MotionLink
                href="/about"
                variants={itemVariants}
                className="group relative px-7 sm:px-8 py-3 bg-[#f58b10] text-white font-bold rounded flex items-center gap-3 overflow-hidden shadow-lg hover:pr-11 sm:hover:pr-12 transition-all active:scale-95 text-sm sm:text-base"
              >
                Learn More
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </MotionLink>
            </div>
          </motion.div>

          {/* Right Side: Animated Images */}
          <div className="relative h-[400px] sm:h-[480px] lg:h-[550px] w-full order-1 lg:order-2">
            {/* Main Large Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="absolute z-10 w-[75%] sm:w-[80%] lg:w-[80%] h-[75%] sm:h-[80%] lg:h-[80%] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:top-auto lg:translate-x-0 lg:translate-y-0 rounded-tl-[60px] sm:rounded-tl-[70px] lg:rounded-tl-[80px] rounded-br-[60px] sm:rounded-br-[70px] lg:rounded-br-[80px] rounded-md overflow-hidden shadow-2xl border-4 border-white"
            >
              <Image
                src="/campaign-creators-gMsnXqILjp4-unsplash.webp"
                alt="Team Meeting"
                fill
                className="object-cover hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>

            {/* Floating Small Image 1 */}
            <motion.div 
              initial={{ opacity: 0, y: -40, x: 30 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="absolute -top-6 sm:-top-8 lg:-top-10 right-2 sm:right-4 lg:right-0 w-[120px] sm:w-[140px] lg:w-[160px] h-[120px] sm:h-[140px] lg:h-[160px] bg-black rounded-full overflow-hidden shadow-xl border-4 border-[#F98E20]"
            >
              <Image
                src="/austin-distel-tLZhFRLj6nY-unsplash.webp"
                alt="Data Analytics"
                fill
                className="object-cover opacity-80"
              />
            </motion.div>

            {/* Floating Small Image 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 40, x: -30 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="absolute -bottom-6 sm:-bottom-8 lg:-bottom-10 left-2 sm:left-4 lg:left-0 w-[140px] sm:w-[160px] lg:w-[180px] h-[100px] sm:h-[110px] lg:h-[120px] bg-[#f58b10] rounded-lg overflow-hidden shadow-xl border-4 border-white"
            >
              <Image
                src="/will-francis-r02wxT3-PYw-unsplash.webp"
                alt="Creative Process"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Decorative Dotted Border */}
            <motion.div 
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
              viewport={{ once: true, amount: 0.4 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none hidden sm:flex"
            >
              <svg width="100%" height="100%" viewBox="0 0 500 500" className="opacity-30 max-w-[90%] max-h-[90%]">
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
      </div>
    </section>
  );
};

export default AboutUsSection;
