"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ImageCTA = () => {
  return (
    <section className="relative py-20 mb-15 overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?crop=entropy&cs=tinysrgb&fit=max&w=1600&q=80')" // creative team office image
        }}
      />

      {/* Subtle Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-5xl text-[#f58b10]  font-bold mb-6"
        >
          Elevate Your Digital Presence
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          viewport={{ once: true }}
          className="text-white/90 max-w-2xl mx-auto mb-10"
        >
          We create stunning websites, apps, and digital strategies that help brands grow. Let’s take your business to the next level together.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-5 justify-center"
        >
        <Link href="/contact">
  <button className="px-8 py-3 bg-white text-primary font-bold rounded-xl shadow-lg hover:scale-105 hover:shadow-primary/20 transition-all duration-300 cursor-pointer active:scale-95">
    Start Your Project
  </button>
</Link>

{/* Schedule Free Consultation - Outline Button */}
<Link href="/consultation">
  <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-primary transition-all duration-300 cursor-pointer active:scale-95">
    Schedule Free Consultation
  </button>
</Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageCTA;
