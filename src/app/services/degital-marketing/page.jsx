"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { Megaphone, BarChart3, Share2, Target } from "lucide-react";

const marketingServices = [
  {
    title: "Search Engine Marketing",
    icon: <Target size={32} />,
    description:
      "Strategic paid search campaigns to drive targeted traffic and maximize ROI.",
  },
  {
    title: "PPC Campaign Management",
    icon: <BarChart3 size={32} />,
    description:
      "Expert Google Ads optimization for higher clicks, conversions, and lower costs.",
  },
  {
    title: "Social Media Marketing",
    icon: <Share2 size={32} />,
    description:
      "Engaging content and management across platforms to build loyal audiences.",
  },
  {
    title: "Brand Promotion & Ads",
    icon: <Megaphone size={32} />,
    description:
      "Creative online advertising strategies that boost visibility and reputation.",
  },
];

export default function VIPDigitalMarketingPage() {
  return (
    <main className="bg-white text-slate-900 overflow-x-hidden">

      {/* --- HERO --- */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80"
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
            Digital <span className="text-[#f58b10]">Marketing</span> Services
          </motion.h1>
          <p className="mt-4 text-white/90 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Grow your brand online with powerful, results-driven strategies that attract customers and deliver real ROI.
          </p>
        </div>
      </section>

      {/* --- IMAGE + DESCRIPTION SECTION --- */}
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
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80"
                alt="Digital Marketing Strategy"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold uppercase border-l-4 border-[#f58b10] pl-4">
              Strategies That <br/> <span className="text-[#f58b10]">Drive</span> Growth
            </h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              At Logoslixsolution, we craft customized digital marketing plans that align with your goals, audience, and industry to build strong online visibility and engagement.
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              Our team stays ahead of trends, using the latest tools and data-driven tactics to boost awareness, reach, and conversions with measurable results.
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              From PPC optimization to social media mastery and reputation building—we deliver transparent, high-impact campaigns that help your business thrive digitally.
            </p>
          </div>
        </div>
      </section>

      {/* --- OUR MARKETING SERVICES CARDS --- */}
      <section className="md:py-16 py-8 bg-slate-50">
        <div className="container mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Our Digital Marketing <span className="text-[#f58b10]">Services</span>
          </h2>
        </div>

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
          {marketingServices.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.03 }}
              className="bg-white border border-gray-200 rounded-2xl shadow hover:shadow-lg transition-all p-6 flex flex-col items-center text-center group hover:border-[#f58b10]"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full -mt-3 mb-4 text-[#f58b10] transition-all group-hover:bg-[#f58b10] group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold uppercase mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="py-16 md:py-20 bg-[#f58b10] text-center text-white">
        <h2 className="text-2xl md:text-4xl font-bold uppercase mb-10">
          Skyrocket Your Online Growth <span className="text-white/90">Today</span>
        </h2>
        <Link
          href="/contact"
          className="inline-block bg-white text-[#f58b10] px-8 py-3 rounded font-bold uppercase hover:bg-gray-100 transition-all"
        >
          Start Your Campaign
        </Link>
      </section>

    </main>
  );
}