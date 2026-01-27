"use client";
import React, { useState } from 'react';
import { motion } from "framer-motion";n
import Link from "next/link";
import Image from "next/image";
import { 
  Monitor, Palette, CreditCard, Layout, FileText, 
  ShoppingCart, Globe, Share2, Layers,
  CheckCircle2, Shield, Star, Crown
} from 'lucide-react';

const PricingPage = () => {
  const [activeTab, setActiveTab] = useState('WEB DESIGN');

  const pricingData = {
    'WEB DESIGN': [
      { 
        name: 'BASIC', price: '299', 
        features: [
          { text: 'Up To 1 Web Page', type: 'feature' },
          { text: '3 sliding Banners', type: 'feature' },
          { text: 'Contact/Querry Form', type: 'feature' },
          { text: 'Social Media Integration', type: 'feature' },
          { text: 'Upto 3 revision', type: 'feature' },
        
          { text: 'Responsive Layout', type: 'feature' },
          { text: 'Google Map Integration', type: 'feature' },
          { text: '48 To 78 Hours TAT', type: 'feature' },
          { text: 'Admin panel', type: 'feature' },
          { text: '100% Unique Design', type: 'feature' }
        ] 
      },
      { 
        name: 'STANDARD', price: '499', 
        features: [
          { text: 'Up To 3 Pages', type: 'feature' },
          { text: '3 sliding Banners', type: 'feature' },
          { text: 'Contact/Querry Form', type: 'feature' },
          { text: 'Social Media Integration', type: 'feature' },
          { text: 'Upto 5 revision', type: 'feature' },
         
          { text: 'Responsive Layout', type: 'feature' },
          { text: 'Google Map Integration', type: 'feature' },
          { text: '48 To 78 Hours TAT', type: 'feature' },
          { text: 'Admin panel', type: 'feature' },
          { text: '100% Satisfaction Gaurant', type: 'feature' }
        ] 
      },
      { 
        name: 'PREMIUM', price: '999', 
        features: [
          { text: 'Up To 5 Pages', type: 'feature' },
          { text: 'Animations', type: 'feature' },
          { text: 'Parallax Effect', type: 'feature' },
          { text: 'Basics SEO Setups', type: 'feature' },
          { text: 'Upto 5 revision', type: 'feature' },
        
          { text: 'Responsive Layout', type: 'feature' },
          { text: 'Google Map Integration', type: 'feature' },
          { text: 'Complete Deployment', type: 'feature' },
          { text: 'Admin panel', type: 'feature' }
        ] 
      },
    ],

    'LOGO DESIGN': [
      { 
        name: 'BASIC', price: '99', 
        features: [
          { text: '2 design concepts', type: 'feature' },
          { text: 'Unlimited Revisions', type: 'feature' },
          { text: '20 to 24 hours TAT', type: 'feature' },
          { text: 'LOGO TYPE INCLUDED', type: 'heading' },
          { text: 'lettermark', type: 'feature' },
          { text: 'wordmark', type: 'feature' },
          { text: 'FILE FORMATS', type: 'heading' },
          { text: 'JPEG, PNG, Ai', type: 'feature' }
        ] 
      },
      { 
        name: 'STANDARD', price: '149', 
        features: [
          { text: '2 design concepts', type: 'feature' },
          { text: 'Unlimited Revisions', type: 'feature' },
          { text: '20 to 24 hours TAT', type: 'feature' },
          { text: 'LOGO TYPE INCLUDED', type: 'heading' },
          { text: 'Pictorial', type: 'feature' },
          { text: 'Iconic', type: 'feature' },
          { text: 'Emblem', type: 'feature' },
          { text: 'Combined', type: 'feature' },
          { text: 'FILE FORMATS', type: 'heading' },
          { text: 'JPEG, PNG, PDF and Ai', type: 'feature' }
        ] 
      },
      { 
        name: 'PREMIUM', price: '199', 
        features: [
          { text: '2 design concepts', type: 'feature' },
          { text: 'Unlimited Revisions', type: 'feature' },
          { text: '20 to 24 hours TAT', type: 'feature' },
          { text: 'LOGO TYPE INCLUDED', type: 'heading' },
          { text: 'Mascot', type: 'feature' },
          { text: 'Abstract', type: 'feature' },
          { text: 'All Logo Types', type: 'feature' },
          { text: 'FILE FORMATS', type: 'heading' },
          { text: 'JPEG, PNG, SVG, PDF, PSD, Ai', type: 'feature' }
        ] 
      },
    ],

    'BUSINESS CARDS': [
      { 
        name: 'BASIC', price: '99', 
        features: [
          { text: 'Quantity: 250', type: 'feature' },
          { text: 'CARD DETAILS', type: 'heading' },
          { text: 'Side: Single | Double', type: 'feature' },
          { text: 'Material: Glossy | Matte', type: 'feature' },
          { text: 'SERVICES', type: 'heading' },
          { text: 'Designing, Printing & Delivery', type: 'feature' }
        ] 
      },
      { 
        name: 'STANDARD', price: '149', 
        features: [
          { text: 'Quantity: 500', type: 'feature' },
          { text: 'CARD DETAILS', type: 'heading' },
          { text: 'Side: Single | Double', type: 'feature' },
          { text: 'Material: Glossy | Matte', type: 'feature' },
          { text: 'Designing, Printing & Delivery', type: 'feature' }
        ] 
      },
      { 
        name: 'PREMIUM', price: '199', 
        features: [
          { text: 'Quantity: 1000', type: 'feature' },
          { text: 'CARD DETAILS', type: 'heading' },
          { text: 'Side: Single | Double', type: 'feature' },
          { text: 'Material: Glossy | Matte', type: 'feature' },
          { text: 'Designing, Printing & Delivery', type: 'feature' }
        ] 
      },
    ],

    'BRANDING': [
      { 
        name: 'STARTER', price: '499', 
        features: [
          { text: 'Basic Logo Design', type: 'feature' },
          { text: 'SOCIAL MEDIA', type: 'heading' },
          { text: 'Profile: FB, IG, TW, LI', type: 'feature' },
          { text: 'STATIONERY', type: 'heading' },
          { text: 'Business Card Design', type: 'feature' },
          { text: 'Email Signature', type: 'feature' }
        ] 
      },
      { 
        name: 'STANDARD', price: '999', 
        features: [
          { text: 'Basic Logo Design', type: 'feature' },
          { text: 'STATIONERY', type: 'heading' },
          { text: 'Letterhead Design', type: 'feature' },
          { text: 'Business Card Design', type: 'feature' },
          { text: 'Email Signature', type: 'feature' }
        ] 
      },
      { 
        name: 'PREMIUM', price: '1499', 
        features: [
          { text: 'Basic Logo Design', type: 'feature' },
          { text: 'STATIONERY', type: 'heading' },
          { text: 'Letterhead Design', type: 'feature' },
          { text: 'Business Card Design', type: 'feature' },
          { text: 'Email Signature', type: 'feature' },
          { text: 'ADDITIONAL', type: 'heading' },
          { text: 'Notepad Design', type: 'feature' },
          { text: 'Flyer | Broucher', type: 'feature' },
          { text: 'T-shirt Design', type: 'feature' }
        ] 
      },
    ],

    'WEB CONTENT': [
      { 
        name: 'BASIC', price: '99', 
        features: [
          { text: 'Creative & Professional', type: 'feature' },
          { text: 'QUALITY CHECK', type: 'heading' },
          { text: '100% Original Content', type: 'feature' },
          { text: '100% Plagiarism FREE', type: 'feature' },
          { text: '0% Mistakes Guarantee', type: 'feature' },
          { text: 'Proofing by Experts', type: 'feature' }
        ] 
      },
      { 
        name: 'STANDARD', price: '199', 
        features: [
          { text: 'Entire Site Content', type: 'feature' },
          { text: 'SEO & QUALITY', type: 'heading' },
          { text: 'SEO Friendly Content', type: 'feature' },
          { text: '100% Plagiarism FREE', type: 'feature' },
          { text: '0% Mistakes Guarantee', type: 'feature' }
        ] 
      },
      { 
        name: 'PREMIUM', price: '299', 
        features: [
          { text: 'Entire Site Content', type: 'feature' },
          { text: 'ADD-ONS', type: 'heading' },
          { text: '3 Relevant Blogs', type: 'feature' },
          { text: 'Blog Pictures Creation', type: 'feature' },
          { text: 'SEO Friendly', type: 'feature' }
        ] 
      },
    ],

    'DOMAIN AND HOSTING': [
      { name: 'BASIC', price: '199', features: [{text:'Domain', type:'feature'}, {text:'Hosting', type:'feature'}, {text:'SSL Certificate', type:'feature'}] },
      { name: 'STANDARD', price: '349', features: [{text:'Domain', type:'feature'}, {text:'Hosting', type:'feature'}, {text:'SSL Certificate', type:'feature'}] },
      { name: 'PREMIUM', price: '449', features: [{text:'Domain', type:'feature'}, {text:'Hosting', type:'feature'}, {text:'SSL Certificate', type:'feature'}] },
    ],

    'SMM': [
      { name: 'BASIC - 3 MONTHS', price: '599', features: [{text:'ACCOUNT CREATION', type:'heading'},{text:'Facebook', type:'feature'},{text:'Instagram', type:'feature'},{text:'Twitter', type:'feature'},{text:'Pinterest', type:'feature'}, {text:'COVER PHOTO', type:'heading'}, {text:'Facebook', type:'feature'}, {text:'Twitter', type:'feature'}, {text:'Pinterest', type:'feature'}, {text:'CONTENT CREATION', type:'heading'},{text:'3 Posts per week', type:'feature'},{text:'Copywriting', type:'feature'},{text:'Visual designs', type:'feature'},{text:'Query and comments reply', type:'feature'},{text:'Business Page Optimization', type:'feature'},{text:'Monthly Progress Report', type:'feature'},{text:'Paid Ads NOT included', type:'feature'}] },
      { name: 'STANDARD - 6 MONTHS', price: '999 - SAVE 200', features: [{text:'ACCOUNT CREATION', type:'heading'},{text:'Facebook', type:'feature'},{text:'Instagram', type:'feature'},{text:'Twitter', type:'feature'},{text:'Pinterest', type:'feature'}, {text:'COVER PHOTO', type:'heading'}, {text:'Facebook', type:'feature'}, {text:'Twitter', type:'feature'}, {text:'Pinterest', type:'feature'}, {text:'CONTENT CREATION', type:'heading'},{text:'3 Posts per week', type:'feature'},{text:'Copywriting', type:'feature'},{text:'Visual designs', type:'feature'},{text:'Query and comments reply', type:'feature'},{text:'Business Page Optimization', type:'feature'},{text:'Monthly Progress Report', type:'feature'},{text:'Paid Ads NOT included', type:'feature'}] },
      { name: 'PREMIUM - 12 MONTHS', price: '1499 - SAVE 500', features: [{text:'ACCOUNT CREATION', type:'heading'},{text:'Facebook', type:'feature'},{text:'Instagram', type:'feature'},{text:'Twitter', type:'feature'},{text:'Pinterest', type:'feature'}, {text:'COVER PHOTO', type:'heading'}, {text:'Facebook', type:'feature'}, {text:'Twitter', type:'feature'}, {text:'Pinterest', type:'feature'}, {text:'CONTENT CREATION', type:'heading'},{text:'3 Posts per week', type:'feature'},{text:'Copywriting', type:'feature'},{text:'Visual designs', type:'feature'},{text:'Query and comments reply', type:'feature'},{text:'Business Page Optimization', type:'feature'},{text:'Monthly Progress Report', type:'feature'},{text:'Paid Ads NOT included', type:'feature'}] },
    ],

    'COMBO PLAN': [
      { name: 'BASIC', price: '499', features: [{text:'02 Logo Concepts', type:'feature'},{text:'250 Business Cards', type:'feature'},{text:'Single Web Page', type:'feature'},{text:'Web Copy (Text)', type:'feature'},{text:'Domain & Hosting + SSL', type:'feature'}] },
      { name: 'STANDARD', price: '899', features: [{text:'02 Logo Concepts', type:'feature'},{text:'500 Business Cards', type:'feature'},{text:'Multi Web Page', type:'feature'},{text:'Web Copy (Text)', type:'feature'},{text:'Domain & Hosting + SSL', type:'feature'}] },
      { name: 'PREMIUM', price: '1199', features: [{text:'02 Logo Concepts', type:'feature'},{text:'500 Business Cards', type:'feature'},{text:'Multi Web Page', type:'feature'},{text:'Web Copy (Text)', type:'feature'},{text:'Domain & Hosting + SSL', type:'feature'},{text:'Basic SEO Setup', type:'feature'},{text:'Google Listing', type:'feature'},{text:'Zoho Business Email', type:'feature'}] },
    ],
  };

  const tabs = [
    { id: 'WEB DESIGN', icon: <Monitor size={16} /> },
    { id: 'LOGO DESIGN', icon: <Palette size={16} /> },
    { id: 'BUSINESS CARDS', icon: <CreditCard size={16} /> },
    { id: 'BRANDING', icon: <Layers size={16} /> },
    { id: 'WEB CONTENT', icon: <FileText size={16} /> },
    { id: 'DOMAIN AND HOSTING', icon: <Globe size={16} /> },
    { id: 'SMM', icon: <Share2 size={16} /> },
    { id: 'COMBO PLAN', icon: <Layout size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-black">
        <Image src="https://images.unsplash.com/photo-1497366216548-37526070297c" alt="Pricing" fill className="object-cover opacity-40" priority />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-[#f58b10] text-4xl md:text-5xl font-black uppercase">Pricing</h1>
           <motion.p className="text-white/90 max-w-2xl mx-auto text-center mt-4 text-sm sm:text-base md:text-lg font-medium leading-relaxed">Choose the perfect plan that fits your business needs. Transparent pricing with no hidden costs just quality results</motion.p>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          
          {/* TABS */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-4 py-2 text-xs font-bold border flex items-center gap-2 transition ${activeTab === tab.id ? "bg-[#f58b10] text-white border-[#f58b10]" : "border-[#f58b10] text-gray-700 hover:bg-[#f58b10] hover:text-white"}`}>
                {tab.icon} {tab.id}
              </button>
            ))}
          </div>

          {/* CARDS */}
          <div className="grid md:grid-cols-3 gap-8">
            {(pricingData[activeTab] || []).map((plan, index) => (
             <div
  key={index}
  className={`relative border-2 p-8 flex flex-col items-center transition min-h-[510px]
   ${index === 1
  ? "border-[#f58b10] scale-105 z-10 bg-white shadow-[0_15px_40px_-5px_rgba(245,139,16,0.4)]"
  : "border-[#f58b10] shadow-lg hover:-translate-y-2"
}`}
>
                <div className="mb-4">
                  {index === 0 && <Shield size={48} className="text-[#f58b10]" />}
                  {index === 1 && (
  <span className="absolute -top-4 px-4 py-1 text-xs font-black text-white bg-[#f58b10] rounded-full shadow-[0_10px_25px_rgba(245,139,16,0.45)]">
    MOST POPULAR
  </span>
)}
                  {index === 2 && <Crown size={48} className="text-[#f58b10]" />}
                </div>

                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <div className="text-4xl font-black text-[#f58b10] my-4">${plan.price}</div>

                {/* FEATURES LIST WITH CONDITIONAL HEADINGS */}
                <ul className="w-full text-left space-y-3 mb-8 max-h-[200px] overflow-y-auto pr-2 scroll-primary">
                  {plan.features.map((f, i) => (
                    f.type === 'heading' ? (
                      <li key={i} className="pt-4 pb-1 text-xs font-black text-black uppercase tracking-widest border-b border-gray-100">
                        {f.text}
                      </li>
                    ) : (
                      <li key={i} className="flex gap-2 text-sm text-gray-600 border-l-2 border-[#f58b10] pl-3">
                        <CheckCircle2 size={14} className="text-[#f58b10] mt-1 shrink-0" />
                        {f.text}
                      </li>
                    )
                  ))}
                </ul>

                <Link href="/contact" className="mt-auto w-full">
                  <button className="w-full bg-[#f58b10] text-white py-3 rounded-full font-bold hover:opacity-90 transition">
                    Book Now
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;