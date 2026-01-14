"use client";

import React from 'react';
import { Mail, MapPin, Phone, Send, ChevronsUp } from 'lucide-react';

const Footer = () => {
  // Scroll to Top Function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0f0b1d]   text-white pt-20 pb-10 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Logo & Newsletter */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#ff6900] rounded-sm flex items-center justify-center">
                <div className="w-4 h-4 bg-white rotate-45"></div>
              </div>
              <h2 className="text-3xl font-bold tracking-tight">DigiPlus</h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Vero eos et accusamus iusto odio dignissimos ducimus blanditiis
            </p>
            <div className="relative flex items-center">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white text-gray-800 py-3.5 px-4 rounded-md focus:outline-none text-sm"
              />
              <button className="absolute right-1.5 bg-[#ff6900] p-2 rounded-md hover:bg-[#e65f00] transition-colors shadow-lg shadow-orange-900/20">
                <Send size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Column 2: Quick Link */}
          <div>
            <h3 className="text-xl font-bold mb-8">Quick Link</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-[#ff6900] cursor-pointer transition-colors">Features</li>
              <li className="hover:text-[#ff6900] cursor-pointer transition-colors">Pricing Plan</li>
              <li className="hover:text-[#ff6900] cursor-pointer transition-colors">Best Program</li>
              <li className="hover:text-[#ff6900] cursor-pointer transition-colors">Press Kit</li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-xl font-bold mb-8">Company</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-[#ff6900] cursor-pointer transition-colors">About</li>
              <li className="hover:text-[#ff6900] cursor-pointer transition-colors">Team Member</li>
              <li className="hover:text-[#ff6900] cursor-pointer transition-colors">Reviews</li>
              <li className="hover:text-[#ff6900] cursor-pointer transition-colors">Latest News</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-xl font-bold mb-8">Contact</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="text-[#ff6900] shrink-0" size={20} />
                <span className="text-gray-400 text-sm leading-snug">
                  55 Main Street, 2nd block Melbourne, Australia
                </span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-[#ff6900] shrink-0" size={20} />
                <span className="text-gray-400 text-sm">Support@gmail.com</span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-[#ff6900] shrink-0" size={20} />
                <span className="text-gray-400 text-sm">+000 (123) 44 55</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line & Scroll Up */}
        <div className="border-t border-gray-800/50 pt-10 flex justify-center relative">
          <button 
            onClick={scrollToTop}
            className="absolute -top-7 bg-[#ff6900] p-3.5 rounded-md hover:bg-[#e65f00] transition-all transform hover:-translate-y-1 shadow-xl shadow-orange-950/40"
          >
            <ChevronsUp className="text-white" size={24} />
          </button>
          <p className="text-gray-500 text-xs">
            © 2026 DigiPlus. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;