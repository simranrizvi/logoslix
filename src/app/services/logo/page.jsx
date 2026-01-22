"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { User, Box, Feather, Shield } from "lucide-react";

const logoServices = [
  {
    title: "Mascot Logo",
    icon: <User size={32} />,
    description:
      "Playful, memorable mascot logos that bring your brand to life and leave a lasting impression.",
  },
  {
    title: "3D Logo",
    icon: <Box size={32} />,
    description:
      "Add depth and sophistication with 3D logos that pop in both digital and print mediums.",
  },
  {
    title: "Minimal Logo",
    icon: <Feather size={32} />,
    description:
      "Sleek, simple, and timeless logos that communicate your brand’s identity effectively and elegantly.",
  },
  {
    title: "Emblem Logo",
    icon: <Shield size={32} />,
    description:
      "Classic emblem logos that convey trust, authority, and prestige for your business or organization.",
  },
];

export default function VIPLogoDesignPage() {
  return (
    <main className="bg-white text-slate-900 overflow-x-hidden">

      {/* --- HERO --- */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
          alt="Hero Background"
          fill
          className="object-cover object-center opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#f58b10] font-bold tracking-widest uppercase text-sm mb-2 block"
          >
            Logoslixsolution Premium
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-5xl font-black tracking-tight uppercase text-white"
          >
            Professional <span className="text-[#f58b10]">Logo Design</span>
          </motion.h1>
          <p className="mt-4 text-white/90 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Build a strong, memorable brand identity with world-class logos that leave a lasting impression.
          </p>
        </div>
      </section>

      {/* --- IMAGE + DESCRIPTION SECTION (Detailed) --- */}
      <section className="py-10 md:py-20 px-6">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* LEFT IMAGE */}
          <div className="w-full lg:w-1/2">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -40 }}
              className="rounded-3xl overflow-hidden shadow-xl h-64 md:h-80"
            >
              <img
                src="https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1000"
                alt="Logo Identity"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold uppercase border-l-4 border-[#f58b10] pl-4">
              Logos That Define Your <br/> <span className="text-[#f58b10] ">Brand</span> 
            </h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              At Logoslixsolution, we understand that a logo is more than just a visual—it’s the foundation of your brand identity. Our team combines creativity and strategy to craft logos that are distinctive, memorable, and aligned with your brand values.
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              We take time to understand your business, target audience, and industry trends to create concepts that resonate. Multiple design variations allow you to choose a logo that fits your vision perfectly.
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              Each logo is designed to be versatile and scalable, ensuring it looks perfect on everything from business cards to websites and social media.
            </p>
          </div>
        </div>
      </section>

      {/* --- OUR LOGO SERVICES CARDS --- */}
      <section className="md:py-16 py-8 bg-slate-50">
        <div className="container mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-15 tracking-tight">Our Logo <span className="text-[#f58b10]">Services</span></h2>
        
        </div>

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
          {logoServices.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.03 }}
              className="bg-white border border-gray-200 rounded-2xl shadow hover:shadow-lg transition-all p-6 flex flex-col items-center text-center group hover:border-[#f58b10]"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full -mt-3 mb-4
                text-[#f58b10] transition-all group-hover:bg-[#f58b10] group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold uppercase mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="py-19 bg-[#f58b10] text-center text-white">
        <h2 className="text-2xl md:text-4xl font-bold uppercase mb-10">
          Create a Timeless Brand <span className="text-white/90">Today</span>
        </h2>
        <Link
          href="/contact"
          className="inline-block bg-white text-[#f58b10] px-8 py-3 rounded font-bold uppercase hover:bg-gray-100 transition-all"
        >
          Book Your Logo
        </Link>
      </section>

    </main>
  );
}
