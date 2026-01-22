"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ImageCTA = () => {
  return (
    <section className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?crop=entropy&cs=tinysrgb&fit=max&w=1600&q=80')"
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-[#f58b10] leading-tight"
        >
          Elevate Your Digital Presence
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          viewport={{ once: true }}
          className="text-white/90 max-w-2xl mx-auto mb-10 text-sm sm:text-base lg:text-lg leading-relaxed"
        >
          We create stunning websites, apps, and digital strategies that help brands grow. Let’s take your business to the next level together.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
        >
          {/* Primary Button */}
          <Link href="/contact">
            <button className="px-8 py-3 bg-white text-[#f58b10] font-bold rounded-xl shadow-lg hover:scale-105 hover:shadow-[#f58b10]/30 transition-all duration-300 cursor-pointer active:scale-95 w-full sm:w-auto">
              Start Your Project
            </button>
          </Link>

          {/* Secondary Button */}
          <Link href="/contact">
            <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-[#f58b10] transition-all duration-300 cursor-pointer active:scale-95 w-full sm:w-auto">
              Schedule Free Consultation
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageCTA;
