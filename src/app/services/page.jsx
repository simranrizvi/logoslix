"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function VIPServicesPage() {
  const services = [
    {
      title: "Logo Design",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=500&auto=format&fit=crop",
      icon: (
        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ),
      features: ["Mascot Logo", "3D Logo", "Minimal Design", "Emblem Logo"],
     link: "/services/logo", // <-- ALAG LINK
      description:
        "Logoslixsolution specializes in world-class logo design services. We create distinctive brand identities that represent your vision.",
    },
    {
      title: "Website Design",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=500&auto=format&fit=crop",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      features: ["Responsive Design", "E-commerce", "CMS Solutions", "Web Development"],
      link: "/services/website",
      description:
        "Delivering high-quality, professional web design services. We build responsive and performance-driven websites.",
    },
    {
      title: "Digital Marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500&auto=format&fit=crop",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      features: ["Result Driven Marketing", "Targeted Audience Growth", "Conversion Focused Strategies", "Data Powered Campaigns"],
      link: "/services/digital-marketing",
      description:
        "Performance-driven strategies to improve brand awareness, audience reach, and conversion rates globally.",
    },
    {
      title: "Branding",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      features: ["Business Cards", "Letterheads", "Custom Apparel", "Email Signatures"],
      link: "/services/branding",
      description:
        "Polished and professional branding essentials that build trust and reinforce your company's credibility.",
    },
    {
      title: "Web Content Service",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=500&auto=format&fit=crop",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h8m-8 4h8m-8-8h8M4 6h16v12H4V6z" />
        </svg>
      ),
      features: ["Web Content Creation", "Content Marketing", "Content Design", "Content Planning & Strategy"],
      link: "/services/web-content-services",
      description:
        "Logoslixsolution specializes in world-class content services. We create strategic, engaging content that represents your brand vision.",
    },
    {
      title: "Social Media Marketing & Management",
      image: "https://images.unsplash.com/photo-1531497865143-6f6f8a0b36e0?q=80&w=500&auto=format&fit=crop",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2v-5a2 2 0 00-2-2h-1l-1 3H7l-1-3H5a2 2 0 00-2 2v5a2 2 0 002 2z" />
        </svg>
      ),
      features: ["Content Creation & Scheduling", "Audience Engagement", "Analytics & Reporting", "Ad Campaign Management"],
      link: "/services/social-media-marketing",
      description:
        "Strategic social media management that grows your online presence, engages your audience, and drives measurable results.",
    },
  ];

  return (
    <main className="bg-white text-gray-900 min-h-screen">
      {/* HERO SECTION */}
      <section className="relative min-h-[60vh] w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 sm:px-6">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
          alt="Hero Background"
          fill
          priority
          className="object-cover object-center opacity-40"
          quality={75}
        />
        <div className="absolute inset-0 bg-black/10 "></div>
        <div className="relative z-10 max-w-4xl mt-20 text-center ">
          <motion.span className="hidden lg:block text-[#f58b10] text-[11px] font-black uppercase tracking-[0.5em] mb-4">
  Premium Agency Experience
</motion.span>
          <motion.h1 className="text-[#f58b10] font-heading font-black text-3xl sm:text-4xl md:text-5xl text-center tracking-tighter leading-tight uppercase">
            Our Services
          </motion.h1>
          <motion.p className="text-white/90 max-w-2xl mx-auto text-center mt-4 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
            Explore our range of premium services designed to elevate your brand. From web design to digital marketing, every solution is tailored to deliver measurable results.
          </motion.p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-12 sm:py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-[#f58b10] transition-all duration-300"
              >
                {/* IMAGE */}
                <div className="relative h-48 sm:h-56 overflow-hidden flex-shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-3 right-3 w-10 h-10 sm:w-12 sm:h-12 bg-[#f58b10] rounded-xl flex items-center justify-center shadow-md">
                    {service.icon}
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <h3 className="text-lg sm:text-xl font-black uppercase text-white">{service.title}</h3>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4 flex-grow">{service.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-4">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-700">
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#f58b10] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link href={service.link}>
                    <button className="w-full py-2 sm:py-3 px-4 cursor-pointer bg-[#f58b10] text-white rounded font-bold text-sm sm:text-base shadow hover:bg-[#d97a0e] transition-all flex items-center justify-center gap-2">
                      View Details
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
