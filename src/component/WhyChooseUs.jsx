"use client";
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Headset, Award, ArrowRight } from "lucide-react";

const features = [
  {
    title: "Revolutionary Solutions",
    desc: "Aise solutions jo aapke business ko aage le jayein, aaj aur kal dono ke liye.",
    icon: <ShieldCheck size={32} />,
    image:
      "https://images.unsplash.com/photo-1542831371-d10be9f00d8a?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Unmatched Speed",
    desc: "Projects ki completion speed jise koi match nahi kar sakta, bina quality compromise kiye.",
    icon: <Zap size={32} />,
    image:
      "https://images.unsplash.com/photo-1555940409-b7b51e604753?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Dedicated Support",
    desc: "24/7 technical aur strategic support, jab bhi aapko zaroorat ho.",
    icon: <Headset size={32} />,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Elite Expertise",
    desc: "Har domain mein top-tier experts ki team jo sirf behtareen delivery karti hai.",
    icon: <Award size={32} />,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative py-28 bg-gradient-to-br from-[#f8f8f8] to-[#ececec] overflow-hidden font-sans">
      {/* Abstract Background Shapes (VIP feel) */}
      <div className="absolute top-1/4 left-1/4 w-[200px] h-[200px] bg-gradient-to-tr from-orange-400 to-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-1/2 right-1/4 w-[250px] h-[250px] bg-gradient-to-tl from-purple-400 to-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-gradient-to-br from-blue-400 to-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-24 max-w-4xl mx-auto"
        >
          <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500 uppercase tracking-[0.25em] mb-4 inline-block">
            Elevate Your Business
          </span>
          <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
            The{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 text-transparent bg-clip-text">
                Future
              </span>
              <span className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-pink-500 opacity-30 blur-sm"></span>
            </span>{" "}
            of Innovation is Here
          </h2>
          <p className="mt-8 text-xl text-gray-600 max-w-2xl mx-auto">
            Hum aapko sirf service nahi, balki ek revolutionary partnership
            offer karte hain jo aapki expectations se bhi aage badh jayegi.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              viewport={{ once: true, amount: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)",
                transition: { duration: 0.3 },
              }}
              className="relative group flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100/70 hover:border-orange-200 transition-all duration-300 transform"
            >
              {/* Image Section */}
              <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>{" "}
                {/* Image overlay */}
              </div>

              {/* Content Section */}
              <div className="p-8 md:p-10 md:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-500 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:rotate-6 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {item.desc}
                  </p>
                </div>

                <a
                  href="#"
                  className="mt-8 flex items-center text-orange-600 font-semibold text-lg hover:text-orange-800 transition-colors duration-300 group-hover:translate-x-1"
                >
                  Explore More
                  <ArrowRight
                    size={20}
                    className="ml-3 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
