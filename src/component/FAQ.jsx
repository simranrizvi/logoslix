"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Headphones } from "lucide-react";

const faqs = [
  {
    question: "What is the project timeline?",
    answer: "Most projects are completed within 2–4 weeks depending on scope."
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Yes, we offer 3 months of free maintenance and priority support."
  },
  {
    question: "How does pricing work?",
    answer: "Pricing is custom-based and depends on your requirements."
  },
  {
    question: "Will the design be unique?",
    answer: "Yes, every design is created from scratch for each client."
  }
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-[#f58b10]  font-bold tracking-widest text-xs uppercase mb-4">
            Help & Support
          </p>
          <h2 className="text-5xl font-bold text-gray-900">
            Frequently Asked <span className="text-[#f58b10] ">Questions</span>
          </h2>
        </motion.div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* FAQ LIST */}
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
                  <span className="font-semibold text-gray-800">
                    {faq.question}
                  </span>
                  <span className="text-[#f58b10] ">
                    {open === index ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence>
                  {open === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-gray-500">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* SMALL IMAGE CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1200"
                alt="Support Team"
                className="w-full h-[280px] object-cover rounded-2xl"
              />

              {/* SUPPORT BADGE */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="mt-6 flex items-center gap-4 bg-[#fff4ec] p-4 rounded-2xl"
              >
                <div className="w-12 h-12 bg-[#f58b10]  rounded-xl flex items-center justify-center text-white">
                  <Headphones size={22} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">24/7 Support</p>
                  <p className="text-xs text-gray-500">
                    Always available for clients
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
