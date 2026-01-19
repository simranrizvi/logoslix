"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

/* =======================
   STATIC DATA
======================= */

const SERVICES = [
  { name: "Web Design", price: "$299", desc: "Premium UI/UX" },
  { name: "Logo Design", price: "$99", desc: "Brand Identity" },
  { name: "Business Cards", price: "$49", desc: "Print Ready" },
  { name: "Branding", price: "$199", desc: "Full Strategy" },
];

const COMBO_PLANS = [
  {
    title: "Silver VIP",
    price: "399",
    desc: "For solopreneurs who need a professional start.",
    features: [
      "02 Logo Concepts",
      "250 Business Cards",
      "Single Web Page",
      "Web Copy (Text)",
    ],
  },
  {
    title: "Gold VIP",
    price: "799",
    popular: true,
    desc: "For growing brands focused on high-end presence.",
    features: [
      "05 Logo Concepts",
      "500 Business Cards",
      "Multi-Page Website",
      "SMM Basic Setup",
    ],
  },
  {
    title: "Platinum VIP",
    price: "999",
    desc: "Complete digital dominance for elite leaders.",
    features: [
      "Premium Branding",
      "E-commerce Website",
      "Google SEO Setup",
      "Zoho Business Email",
    ],
  },
];

export default function VIPPricingPage() {
  return (
    <main className="font-sans bg-white text-black min-h-screen">
      {/* ================= HEADER (NO HEADING) ================= */}
     <section 
        className="relative pt-3 pb-40 px-6 text-center bg-cover bg-fixed bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        
         

        <div className="relative z-10 max-w-5xl mx-auto mt-30">
          <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <span className="text-[#f58b10] text-[12px] font-black uppercase tracking-[0.6em] mb-4 block">
                      Premium Agency Experience
                    </span>
                    <h1 className="text-white text-5xl md:text-8xl font-[1000] tracking-tighter mb-16  leading-[0.9] uppercase">
                      Pricing <br /> <span className="text-[#f58b10] italic"></span>
                    </h1>
                  </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[15px] bg-white/20 border border-white/30 shadow-2xl">
            {SERVICES.map((service, i) => (
              <div
                key={i}
                className="bg-white p-6 hover:bg-orange-50 transition-colors cursor-pointer"
              >
                <h4 className="text-[#f58b10] font-black text-xs uppercase tracking-widest mb-1">
                  {service.name}
                </h4>
                <p className="text-gray-600 text-[10px] uppercase font-bold mb-2">
                  {service.desc}
                </p>
                <p className="text-xl font-black">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="max-w-7xl mx-auto px-6 -mt-24 pb-24">
        <div className="grid md:grid-cols-3 gap-7 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100">
          {COMBO_PLANS.map((plan, i) => (
            <motion.article
              key={i}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`relative bg-white p-10 flex flex-col border-r last:border-r-0 border-gray-100 will-change-transform ${
                plan.popular ? "ring-4 ring-[#f58b10] z-10 shadow-2xl" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 w-full bg-[#f58b10] text-white text-[10px] font-black py-2 text-center uppercase tracking-[0.2em]">
                  Most Popular
                </div>
              )}

              <div className="text-center mt-4">
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">
                  {plan.title}
                </h3>

                <p className="text-gray-500 text-sm h-12 mb-8 leading-relaxed font-medium">
                  {plan.desc}
                </p>

                <div className="mb-8">
                  <span className="text-xl font-bold align-top mt-2 inline-block">
                    $
                  </span>
                  <span className="text-6xl font-black tracking-tighter">
                    {plan.price}
                  </span>
                  <p className="text-gray-400 text-[10px] font-bold uppercase mt-2">
                    Per Month, Paid Yearly (USD)
                  </p>
                </div>

                <button
                  type="button"
                  className={`w-full py-4 font-black uppercase text-xs tracking-widest transition-all border-2 mb-10 focus:outline-none focus:ring-2 focus:ring-[#f58b10]/40 ${
                    plan.popular
                      ? "bg-[#f58b10] border-[#f58b10] text-white hover:bg-transparent hover:text-[#f58b10]"
                      : "bg-transparent border-[#f58b10] text-[#f58b10] hover:bg-[#f58b10] hover:text-white"
                  }`}
                >
                  Get Started
                </button>
              </div>

              <div className="space-y-4 border-t border-gray-100 pt-8">
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">
                  What's Included:
                </p>
                {plan.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-sm font-medium text-gray-700"
                  >
                    <Check size={16} className="text-[#f58b10]" strokeWidth={3} />
                    {feature}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-50 py-10 border-t border-gray-200 text-center">
        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.5em]">
         
        </p>
      </footer>
    </main>
  );
}
