"use client";

import { motion } from "framer-motion";
import { FiSearch, FiCalendar, FiVideo, FiRefreshCw } from "react-icons/fi";

const steps = [
  {
    icon: <FiSearch className="w-8 h-8" />,
    title: "Choose Gear",
    desc: "Browse our extensive inventory to find the exact equipment for your shoot."
  },
  {
    icon: <FiCalendar className="w-8 h-8" />,
    title: "Book Dates",
    desc: "Select your rental period and complete our quick verification process."
  },
  {
    icon: <FiVideo className="w-8 h-8" />,
    title: "Shoot",
    desc: "Pick up the gear or get it delivered, and focus entirely on creating."
  },
  {
    icon: <FiRefreshCw className="w-8 h-8" />,
    title: "Return",
    desc: "Drop the equipment back off using our hassle-free return system."
  }
];

export default function RentalProcess() {
  return (
    <section id="RentalProcess" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-brand-700 font-semibold tracking-wider uppercase text-sm mb-3">
            How It Works
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Simple Rental Process
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector Line hidden on mobile */}
          <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-[2px] bg-gray-200 z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white border-[4px] border-white text-gray-900 shadow-md mb-6 group hover:text-brand-700 hover:border-brand-100 transition-colors duration-300 flex items-center justify-center">
                {step.icon}
              </div>
              <div className="glass px-6 py-4 w-full h-full text-center hover:border-gray-300 transition-colors">
                <span className="text-brand-700 text-sm font-black mb-1 block">STEP {index + 1}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
