"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { PenTool, LayoutDashboard, FileText, BarChart3, Lightbulb } from "lucide-react";

const contentServices = [
  {
    title: "Web Content Creation",
    icon: <PenTool size={32} />,
    description:
      "Engaging, SEO-optimized web copy, blogs, and pages that drive traffic and conversions.",
  },
  {
    title: "Content Marketing",
    icon: <BarChart3 size={32} />,
    description:
      "Results-driven campaigns that build authority, nurture leads, and boost brand loyalty.",
  },
  {
    title: "Content Design",
    icon: <LayoutDashboard size={32} />,
    description:
      "Visually compelling content layouts that enhance readability and user experience.",
  },
  {
    title: "Content Planning",
    icon: <Lightbulb size={32} />,
    description:
      "Strategic calendars and roadmaps to ensure consistent, purposeful content delivery.",
  },
  {
    title: "Content Strategy",
    icon: <FileText size={32} />,
    description:
      "Tailored plans that align content with business goals for long-term growth.",
  },
];

export default function VIPWebContentPage() {
  return (
    <main className="bg-white text-slate-900 overflow-x-hidden">

      {/* --- HERO --- */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80"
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
            Web Content & <span className="text-[#f58b10]">Marketing</span>
          </motion.h1>
          <p className="mt-4 text-white/90 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Create purposeful, high-impact content that engages audiences, builds trust, and drives real business results.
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
              className="rounded-3xl overflow-hidden shadow-xl h-64 md:h-80 lg:h-[420px]"
            >
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000"
                alt="Content Strategy Team"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold uppercase border-l-4 border-[#f58b10] pl-4">
              Content That <br/> <span className="text-[#f58b10]">Performs</span> & Connects
            </h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              At Logoslixsolution, we craft strategic, high-quality content that goes beyond volume—it's designed to engage, convert, and strengthen your brand voice.
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              From planning and strategy to creation and design, every piece aligns with your goals, resonates with your audience, and supports long-term growth.
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              Our approach ensures consistent, purposeful content that builds authority, improves SEO, and delivers measurable results across your digital presence.
            </p>
          </div>
        </div>
      </section>

      {/* --- OUR CONTENT SERVICES CARDS --- */}
      <section className="md:py-16 py-8 bg-slate-50">
        <div className="container mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Our Content <span className="text-[#f58b10]">Services</span>
          </h2>
        </div>

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
          {contentServices.map((service, idx) => (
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
          Elevate Your Content Game <span className="text-white/90">Today</span>
        </h2>
        <Link
          href="/contact"
          className="inline-block bg-white text-[#f58b10] px-8 py-3 rounded font-bold uppercase hover:bg-gray-100 transition-all"
        >
          Start Your Content Strategy
        </Link>
      </section>

    </main>
  );
}