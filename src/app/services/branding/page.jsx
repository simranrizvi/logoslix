"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { CreditCard, FileText, Mail, Shirt, Box } from "lucide-react";

const brandingServices = [
  {
    title: "Business Card Design",
    icon: <CreditCard size={32} />,
    description:
      "Modern, impactful cards that make a strong first impression and reinforce brand professionalism.",
  },
  {
    title: "Letterhead Design",
    icon: <FileText size={32} />,
    description:
      "Elegant, consistent letterheads that build trust and elevate every official communication.",
  },
  {
    title: "Envelope Design",
    icon: <Mail size={32} />,
    description:
      "Custom envelopes that complement your brand and make your mailings stand out instantly.",
  },
  {
    title: "Email Signature Design",
    icon: <Mail size={32} />,
    description:
      "Professional signatures that promote your brand in every email with style and consistency.",
  },
  {
    title: "Custom T-Shirt Design",
    icon: <Shirt size={32} />,
    description:
      "Creative, high-quality T-shirts that boost visibility and showcase your brand personality.",
  },
  {
    title: "Custom Box Design",
    icon: <Box size={32} />,
    description:
      "Stylish caps that enhance recognition and promote your brand wherever your team goes.",
  },
];

export default function VIPBrandingPage() {
  return (
    <main className="bg-white text-slate-900 overflow-x-hidden">

      {/* --- HERO --- */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1551489186-cf8726f514f8?auto=format&fit=crop&w=1600&q=80"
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
            Professional <span className="text-[#f58b10]">Branding</span> Solutions
          </motion.h1>
          <p className="mt-4 text-white/90 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Create a cohesive, memorable brand identity with premium stationery, apparel, and digital assets that leave a lasting impression.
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
                src="https://images.unsplash.com/photo-1589829545856-d10d7d6d8c2e?auto=format&fit=crop&w=1000"
                alt="Branding Materials Showcase"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-2xl md:text-4xl font-bold uppercase border-l-4 border-[#f58b10] pl-4">
              Branding That <br/> <span className="text-[#f58b10]">Connects</span> & Converts
            </h2>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              At Logoslixsolution, we create cohesive brand touchpoints—from business cards to apparel—that strengthen recognition, build trust, and communicate professionalism at every interaction.
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              Every design is tailored to your brand personality, ensuring consistency across stationery, digital assets, and merchandise. We focus on modern aesthetics that make your brand stand out and feel premium.
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              Whether it's a sleek business card, polished letterhead, standout envelope, pro email signature, or eye-catching T-shirts and caps—our branding solutions help you make a powerful, lasting impression.
            </p>
          </div>
        </div>
      </section>

      {/* --- OUR BRANDING SERVICES CARDS --- */}
      <section className="md:py-16 py-8 bg-slate-50">
        <div className="container mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Our Branding <span className="text-[#f58b10]">Services</span>
          </h2>
        </div>

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
          {brandingServices.map((service, idx) => (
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
          Build Your Complete Brand Identity <span className="text-white/90">Today</span>
        </h2>
        <Link
          href="/contact"
          className="inline-block bg-white text-[#f58b10] px-8 py-3 rounded font-bold uppercase hover:bg-gray-100 transition-all"
        >
          Get Your Branding Package
        </Link>
      </section>

    </main>
  );
}