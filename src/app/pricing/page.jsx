"use client";
import React, { useState } from 'react';
import Link from "next/link";
import Image from "next/image";
import { 
  Monitor, Palette, CreditCard, Layout, FileText, 
  ShoppingCart, Globe, Share2, Search, Target, Layers,
  CheckCircle2, Phone, MessageCircle,Shield,Star,Crown
} from 'lucide-react';

import { motion } from "framer-motion";

const PricingPage = () => {
  // 1. State for Dynamic Tabs
  const [activeTab, setActiveTab] = useState('WEB DESIGN');

  // 2. Pricing Data
 const pricingData = {
  'WEB DESIGN': [
    { name: 'BASIC', price: '599', features: ['Up To 3 Web Pages', 'Responsive Layout'] },
    { name: 'STANDARD', price: '999', features: ['Up To 7 Pages', 'SEO Ready'] },
    { name: 'PREMIUM', price: '1499', features: ['Up To 12 Pages', 'Unlimited Revisions'] },
  ],

  'LOGO DESIGN': [
    { name: 'STARTER', price: '199', features: ['2 Concepts', '2 Revisions'] },
    { name: 'PRO', price: '399', features: ['4 Concepts', 'Unlimited Revisions'] },
    { name: 'ENTERPRISE', price: '699', features: ['8 Concepts', 'Brand Kit'] },
  ],

  'BUSINESS CARDS': [
    { name: 'BASIC', price: '99', features: ['1 Design', 'Print Ready'] },
    { name: 'STANDARD', price: '199', features: ['2 Designs', 'Both Sides'] },
    { name: 'PREMIUM', price: '299', features: ['3 Designs', 'Premium Finish'] },
  ],

  'BRANDING': [
    { name: 'STARTER', price: '499', features: ['Logo', 'Color Palette'] },
    { name: 'STANDARD', price: '999', features: ['Logo', 'Stationery'] },
    { name: 'PREMIUM', price: '1499', features: ['Full Brand Kit'] },
  ],

  'WEB CONTENT': [
    { name: 'BASIC', price: '149', features: ['3 Pages Content'] },
    { name: 'STANDARD', price: '299', features: ['7 Pages Content'] },
    { name: 'PREMIUM', price: '499', features: ['SEO Optimized Content'] },
  ],

  'ECOMMERCE STORE': [
    { name: 'STARTER', price: '999', features: ['10 Products', 'Payment Setup'] },
    { name: 'STANDARD', price: '1999', features: ['50 Products', 'Admin Panel'] },
    { name: 'PREMIUM', price: '2999', features: ['Unlimited Products'] },
  ],

  'DOMAIN AND HOSTING': [
    { name: 'BASIC', price: '99', features: ['1 Year Domain'] },
    { name: 'STANDARD', price: '199', features: ['Domain + Hosting'] },
    { name: 'PREMIUM', price: '299', features: ['SSL + Email'] },
  ],

  'SMM': [
    { name: 'STARTER', price: '299', features: ['5 Posts / Week'] },
    { name: 'STANDARD', price: '599', features: ['Daily Posts'] },
    { name: 'PREMIUM', price: '999', features: ['Ads + Analytics'] },
  ],

  'SEO': [
    { name: 'BASIC', price: '399', features: ['On Page SEO'] },
    { name: 'STANDARD', price: '699', features: ['On + Off Page'] },
    { name: 'PREMIUM', price: '999', features: ['Monthly Reports'] },
  ],

  'PPC': [
    { name: 'STARTER', price: '299', features: ['Google Ads Setup'] },
    { name: 'STANDARD', price: '599', features: ['Ads + Optimization'] },
    { name: 'PREMIUM', price: '999', features: ['Scaling Campaigns'] },
  ],

  'COMBO PLAN': [
    { name: 'STARTER', price: '1499', features: ['Web + Logo'] },
    { name: 'STANDARD', price: '2499', features: ['Web + Logo + SEO'] },
    { name: 'PREMIUM', price: '3499', features: ['All Services Included'] },
  ],
};


  const tabs = [
    { id: 'WEB DESIGN', icon: <Monitor size={16} /> },
    { id: 'LOGO DESIGN', icon: <Palette size={16} /> },
    { id: 'BUSINESS CARDS', icon: <CreditCard size={16} /> },
    { id: 'BRANDING', icon: <Layers size={16} /> },
    { id: 'WEB CONTENT', icon: <FileText size={16} /> },
    { id: 'ECOMMERCE STORE', icon: <ShoppingCart size={16} /> },
    { id: 'DOMAIN AND HOSTING', icon: <Globe size={16} /> },
    { id: 'SMM', icon: <Share2 size={16} /> },
    { id: 'SEO', icon: <Search size={16} /> },
    { id: 'PPC', icon: <Target size={16} /> },
    { id: 'COMBO PLAN', icon: <Layout size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[70vh] w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Optimized Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
        alt="Hero Background"
        fill
        priority // Yeh image ko sabse pehle load karega
        className="object-cover object-center opacity-40"
        quality={75}
      />

      {/* Static Overlay - No complex gradients for faster paint */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }} // Boht fast fade-in
        >
          <motion.span 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-primary hidden lg:block  text-center text-[11px] font-black uppercase tracking-[0.5em] mb-4 block"
          >
            Premium Agency Experience
          </motion.span>

          <motion.h1 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-primary font-heading font-black text-4xl md:text-6xl text-center tracking-tighter leading-none uppercase"
          >
            Pricing
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-white/90 max-w-2xl mx-auto text-center mt-6 text-base md:text-lg font-medium leading-relaxed"
          >
            Simple, transparent pricing designed to match your goals.  
            No hidden fees — just premium digital solutions that deliver results.
          </motion.p>
        </motion.div>
      </div>
    </section>


      {/* PRICING SECTION */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 uppercase">Invest In Your Brand With Confidence</h2>
          <h3 className="text-3xl font-black text-[#f58b10] mt-2 mb-4 uppercase">
            Clear Pricing. No Surprises. Only Results.
          </h3>
          <p className="text-gray-500 mb-10">We Provide The Most Flexible Design Packages</p>

          {/* DYNAMIC TABS */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-5xl mx-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 cursor-pointer text-xs font-bold border transition-all duration-300 flex items-center gap-2
                  ${activeTab === tab.id 
                    ? 'bg-[#f58b10] text-white border-[#f58b10]' 
                    : 'text-gray-700 border-[#f58b10] hover:bg-[#f58b10] hover:text-white'}`}
              >
                {tab.icon} {tab.id}
              </button>
            ))}
          </div>

          {/* PRICING CARDS */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {(pricingData[activeTab] || pricingData['WEB DESIGN']).map((plan, index) => (
              <div key={index} className=" border-2 border-[#f58b10] rounded-sm p-8 relative
    transition-all duration-300 ease-out shadow-2xl
    hover:-translate-y-3 hover:shadow-2xl
    flex flex-col items-center">
                {/* Icon based on plan index */}
                <div className="mb-4">
                    {index === 0 && <Shield size={48} className="text-orange-500" />}
                    {index === 1 && <Star size={48} className="text-orange-500" />}
                    {index === 2 && <Crown size={48} className="text-orange-500" />}
                </div>

                <h4 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h4>
                <div className="text-4xl font-black text-[#f58b10] mb-6">${plan.price}</div>

                <ul className="text-left w-full space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 border-l-2 border-[#f58b10] pl-3">
                      <CheckCircle2 size={14} className="text-[#f58b10] mt-0.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/contact">
  <button className="bg-[#f58b10] cursor-pointer text-white font-bold py-3 px-10 rounded-full hover:bg-opacity-90 transition-all mt-auto">
    Book Now
  </button>
</Link>

                <div className="mt-6 w-full pt-4 border-t flex justify-between text-[10px] font-bold text-gray-700">
                    <div className="flex flex-col items-start leading-tight">
                        <span>SPEAK WITH US?</span>
                        <span className="text-blue-600">(240) 319-4630</span>
                    </div>
                    <div className="flex flex-col items-end leading-tight">
                        <span>WANT TO DISCUSS</span>
                        <span className="text-blue-600 uppercase">Live Chat Now</span>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default PricingPage;