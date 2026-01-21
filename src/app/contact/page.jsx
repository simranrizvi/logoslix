"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, Globe, MessageSquare } from "lucide-react";

export default function VIPContactPage() {
  // Form handler to avoid refresh
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
  };

  return (
    <main className="font-sans bg-[#f8fafc] min-h-screen selection:bg-[#f58b10] selection:text-white">
      
      {/* ================= HEADER: PREMIUM GLASS DESIGN ================= */}
      <section 
        className="relative pt-32 pb-48 px-6 text-center bg-cover bg-fixed bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#f58b10] text-[12px] font-black uppercase tracking-[0.6em] mb-4 block">
              Premium Agency Experience
            </span>
            <h1 className="text-primary text-5xl md:text-6xl font-[1000] tracking-tighter mb-16 leading-[0.9] uppercase">
              Contact Us <br /> <span className="text-[#f58b10] italic"></span>
            </h1>
          </motion.div>

          {/* --- TOP TABS (Connected Layout like ActiveCampaign) --- */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[3px] bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl overflow-hidden rounded-sm">
            <ContactTab icon={<Phone size={18}/>} title="Call Support" detail="+91 80004 36640" />
            <ContactTab icon={<Mail size={18}/>} title="Official Email" detail="info@expertweb.com" />
            <ContactTab icon={<Globe size={18}/>} title="Live Website" detail="expertwebdesigning.com" />
            <ContactTab icon={<MessageSquare size={18}/>} title="WhatsApp Chat" detail="+91 80004 36640" />
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT: GRID & FORM ================= */}
      <section className="max-w-7xl mx-auto px-6 -mt-20 pb-24 relative z-20">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-4 bg-white shadow-[0_40px_100px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden rounded">
          
          {/* LEFT: Information Grid (Compact Cards) */}
<div className="bg-white p-4 flex flex-col">
  {/* Section Heading */}
  <h2 className="text-xl md:text-2xl font-bold mt-10  text-[#f58b10] mb-10 text-center">
    Contact Information
  </h2>

  {/* Cards Grid */}
  <div className="grid grid-cols-2 gap-4">
    <DetailBox 
      icon={<Phone size={30} strokeWidth={1.2}/>} 
      title="Phone Number" 
      content="+91 80004 36640" 
      delay={0.1}
    />
    <DetailBox 
      icon={<Mail size={30} strokeWidth={1.2}/>} 
      title="Email Address" 
      content="info@expertwebdesigning.com" 
      subContent="sales@expertwebdesigning.com"
      delay={0.2}
    />
    <DetailBox 
      icon={<MapPin size={30} strokeWidth={1.2}/>} 
      title="Our Location" 
      content="518, Rhythm Plaza, Nikol, Ahmedabad - 382350" 
      delay={0.3}
    />
    <DetailBox 
      icon={<Clock size={30} strokeWidth={1.2}/>} 
      title="Office Hours" 
      content="Monday To Saturday" 
      subContent="09:00 AM To 06:00 PM"
      delay={0.4}
    />
  </div>
</div>


          {/* RIGHT: Professional Form (Compact & Aligned) */}
          <div className="bg-[#eff2f5] p-8 md:p-10 relative border-l border-gray-200">
            <div className="bg-[#f58b10] text-white py-3 px-4 mb-8 -mx-8 md:-mx-10 text-center font-black tracking-widest uppercase text-xs">
              Contact Us Form
            </div>
            
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name *" className="w-full p-3 bg-white border-none focus:ring-2 focus:ring-[#f58b10] outline-none text-[11px] font-bold uppercase tracking-widest shadow-sm" required />
                <input type="text" placeholder="Last Name" className="w-full p-3 bg-white border-none focus:ring-2 focus:ring-[#f58b10] outline-none text-[11px] font-bold uppercase tracking-widest shadow-sm" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Mobile No *" className="w-full p-3 bg-white border-none focus:ring-2 focus:ring-[#f58b10] outline-none text-[11px] font-bold uppercase tracking-widest shadow-sm" required />
                <input type="email" placeholder="Email ID *" className="w-full p-3 bg-white border-none focus:ring-2 focus:ring-[#f58b10] outline-none text-[11px] font-bold uppercase tracking-widest shadow-sm" required />
              </div>

              <textarea placeholder="Tell us about your project..." rows="4" className="w-full p-3 bg-white border-none focus:ring-2 focus:ring-[#f58b10] outline-none text-[11px] font-bold uppercase tracking-widest shadow-sm resize-none"></textarea>
              
              {/* Security Box */}
              <div className="bg-white p-4 border border-gray-200 space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Verification *</label>
                <div className="flex gap-3 items-center">
                  <input type="text" placeholder="Type Here" className="flex-1 p-2 bg-[#f8fafc] border border-gray-100 outline-none text-xs font-bold" required />
                  <div className="bg-[#002e5b] text-white px-4 py-1 font-mono italic tracking-[0.3em] text-lg select-none">
                    p s t 5 s
                  </div>
                </div>
              </div>

              <button className="group relative w-full h-14 mt-6 overflow-hidden bg-white border-2 border-[#f58b10] transition-all duration-500">
                <div className="absolute inset-0 w-0 bg-[#f58b10] transition-all duration-500 ease-out group-hover:w-full"></div>
                <span className="relative z-10 flex items-center justify-center gap-2 text-[#f58b10] font-black uppercase tracking-[0.25em] text-[11px] group-hover:text-white transition-colors duration-500">
                  Send Your Inquiry <Send size={14} />
                </span>
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* ================= MAP SECTION ================= */}
     <section className="w-full h-[400px] relative">
  <iframe
    title="Map"
    src="https://www.google.com/maps?q=Ahmedabad,+India&output=embed"
    className="w-full h-full border-0"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
  
  {/* Black Overlay */}
  <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
</section>

      <footer className="py-16 text-center text-gray-400 text-[10px] font-black uppercase tracking-[0.6em]">
       
      </footer>
    </main>
  );
}

// Components
function ContactTab({ icon, title, detail }) {
  return (
    <div className="bg-white/5 hover:bg-white/20 transition-all p-6 md:p-8 flex flex-col items-center justify-center border-r border-white/10 group">
      <div className="text-[#f58b10] mb-2 group-hover:scale-110 transition-transform">{icon}</div>
      <h4 className="text-white/40 font-bold text-[9px] uppercase tracking-widest mb-1">{title}</h4>
      <p className="text-white text-[11px] font-black truncate">{detail}</p>
    </div>
  );
}
function DetailBox({ icon, title, content, subContent, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: delay }}
      viewport={{ once: true }}
      className="group relative w-full max-w-[270px] h-full max-h-[200px] p-4 shadow-[0_4px_10px_-2px_rgba(0,0,0,0.15)] border border-gray-200 flex flex-col items-center text-center justify-center space-y-2 overflow-hidden transition-all duration-500 hover:bg-white mx-auto"
    >
      {/* Hover Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>

      {/* Icon */}
      <div className="relative">
        <div className="absolute -inset-1.5 rounded-full border border-[#f58b10]/60 scale-0 group-hover:scale-100 transition-transform duration-500"></div>
        <div className="p-3 bg-gray-50 text-[#333] group-hover:bg-[#f58b10] group-hover:text-white transition-all duration-500 rounded-2xl rotate-2 group-hover:rotate-0 shadow-sm">
          {icon}
        </div>
      </div>

      {/* Text */}
      <div className="relative z-10 space-y-1">
        <h3 className="text-[10px] font-[900] uppercase tracking-[0.25em] text-gray-400 group-hover:text-[#f58b10] transition-colors">
          {title}
        </h3>
        <div className="space-y-0.5">
          <p className="text-black text-[13px] font-bold">{content}</p>
          {subContent && (
            <p className="text-gray-500 text-[9px] font-bold uppercase tracking-tighter opacity-70 group-hover:opacity-100">
              {subContent}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#f58b10] group-hover:w-full transition-all duration-700 rounded-full"></div>
    </motion.div>
  );
}
