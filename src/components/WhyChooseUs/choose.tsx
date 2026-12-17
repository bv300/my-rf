"use client";

import { motion } from "framer-motion";
import { FiCamera, FiShield, FiClock, FiUserCheck } from "react-icons/fi";

const reasons = [
  {
    icon: <FiCamera className="w-8 h-8" />,
    title: "Premium Selection",
    description: "Access a curated collection of the latest mirrorless and DSLR cameras from world-leading brands like Canon, Sony, and Nikon.",
  },
  {
    icon: <FiUserCheck className="w-8 h-8" />,
    title: "Expert Guidance",
    description: "Our team of professional photographers is here to help you choose the perfect gear for your specific creative vision.",
  },
  {
    icon: <FiClock className="w-8 h-8" />,
    title: "Flexible Rentals",
    description: "Whether it's a weekend shoot or a month-long production, our flexible rental periods adapt to your schedule.",
  },
  {
    icon: <FiShield className="w-8 h-8" />,
    title: "Fully Insured",
    description: "Every piece of equipment is thoroughly inspected and comes with comprehensive insurance coverage for complete peace of mind.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="WhyChooseUs" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-primary-300"></div>
            <span className="text-primary-600 font-bold tracking-widest text-sm uppercase px-2">
              The RF Advantage
            </span>
            <div className="h-[1px] w-12 bg-primary-300"></div>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-gray-900 mb-6"
          >
            Why Choose Us
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            We provide more than just equipment. We offer professional-grade solutions and expertise to elevate your photography journey.
          </motion.p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className="p-8 rounded-3xl bg-gray-50 border border-transparent hover:border-primary-100 hover:bg-white hover:shadow-xl hover:shadow-primary-600/5 transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 text-primary-600 shadow-sm group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-20 py-12 border-t border-gray-100 flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
        >
          {/* Using placeholder text for brand trust indicators */}
          <span className="text-xl font-serif italic text-gray-400">Trusted by over 5000+ creators worldwide</span>
        </motion.div>
        
      </div>
    </section>
  );
}
