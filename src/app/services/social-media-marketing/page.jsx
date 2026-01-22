"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { Users, BarChart, Megaphone, MessageCircle } from "lucide-react";

const socialServices = [
  {
    title: "Content Creation & Scheduling",
    icon: <Megaphone size={32} />,
    description:
      "Create engaging, brand-aligned content and schedule it across platforms for maximum reach.",
  },
  {
    title: "Audience Engagement",
    icon: <Users size={32} />,
    description:
      "Interact with followers, respond to queries, and build a loyal online community.",
  },
  {
    title: "Analytics & Reporting",
    icon: <BarChart size={32} />,
    description:
      "Track performance metrics and gain actionable insights to improve your social media campaigns.",
  },
  {
    title: "Ad Campaign Management",
    icon: <MessageCircle size={32} />,
    description:
      "Targeted ads that maximize conversions, reach the right audience, and increase ROI.",
  },
];

export default function VIPSocialMediaPage() {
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
            Social Media <span className="text-[#f58b10]">Marketing</span>
          </motion.h1>
          <p className="mt-4 text-white/90 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Boost your online presence, engage your audience, and drive measurable results with our expert social media marketing strategies.
          </p>
        </div>
      </section>

      {/* --- IMAGE + DESCRIPTION SECTION --- */}
      <section className="py-10 md:py-20 px-6 max-w-7xl mx-auto">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-15">
          {/* LEFT IMAGE */}
          <div className="w-full lg:w-1/2">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -40 }}
              className="rounded-3xl overflow-hidden shadow-xl h-64 md:h-80 "
            >
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1000"
                alt="Social Media Marketing"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold uppercase border-l-4 border-[#f58b10] pl-4">
              Social Media That <br/> <span className="text-[#f58b10]">Grows</span> Your Brand
            </h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              At Logoslixsolution, we manage your social media presence to engage followers, create impact, and build trust with your target audience.
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              From content creation to ad campaigns, we handle everything to ensure your brand shines online and reaches the right audience.
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              Our strategies are data-driven and result-oriented, focusing on increasing engagement, followers, and measurable ROI.
            </p>
          </div>
        </div>
      </section>

      {/* --- OUR SOCIAL MEDIA SERVICES CARDS --- */}
      <section className="md:py-16 py-8 bg-slate-50">
        <div className="container mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Our Social <span className="text-[#f58b10]">Services</span>
          </h2>
        </div>

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
          {socialServices.map((service, idx) => (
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
          Elevate Your Social Presence <span className="text-white/90">Today</span>
        </h2>
        <Link
          href="/contact"
          className="inline-block bg-white text-[#f58b10] px-8 py-3 rounded font-bold uppercase hover:bg-gray-100 transition-all"
        >
          Get Started Now
        </Link>
      </section>

    </main>
  );
}
