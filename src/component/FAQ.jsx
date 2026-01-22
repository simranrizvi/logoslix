"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Headphones } from "lucide-react";

const faqs = [
  { question: "What is the project timeline?", answer: "Most projects are completed within 2–4 weeks depending on scope." },
  { question: "Do you provide post-launch support?", answer: "Yes, we offer 3 months of free maintenance and priority support." },
  { question: "How does pricing work?", answer: "Pricing is custom-based and depends on your requirements." },
  { question: "Will the design be unique?", answer: "Yes, every design is created from scratch for each client." },
];

const FAQ = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <p className="text-[#f58b10] font-bold tracking-widest text-xs uppercase mb-4">
            Help & Support
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-blackleading-tight">
            Frequently Asked <span className="text-[#f58b10]">Questions</span>
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

          {/* FAQ List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm"
              >
                <button
                  onClick={() => setOpen(open === index ? null : index)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left"
                >
                  <span className="font-semibold text-gray-800">{faq.question}</span>
                  <span className="text-[#f58b10]">
                    {open === index ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence>
                  {open === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm sm:text-base text-gray-500">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200"
                alt="Support Team"
                className="w-full h-[240px] sm:h-[280px] lg:h-[320px] object-cover rounded-2xl"
              />

             
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
