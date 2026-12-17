"use client";

import { motion } from "framer-motion";
// import { FiArrowRight } from "react-icons/fi";

export default function CallToAction() {
  return (
    <section className="py-24 relative overflow-hidden border-t border-gray-200">
      <div className="absolute inset-0 bg-[#FAFAFA]"></div>
      
      {/* Background decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-700/5 blur-[150px] rounded-full pointer-events-none mix-blend-multiply"></div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center z-10 bg-brand-700 py-16 rounded-[3rem] shadow-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            Start Your <span className="text-blue-300">Photography</span> <br className="hidden md:block" /> Journey Today
          </h2>
          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
          Whether you want to rent the latest tech for a weekend shoot or purchase verified used gear for your arsenal, we&apos;ve got you covered.
          </p>
          
          {/* <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-brand-900 px-8 py-4 rounded-full font-bold shadow-lg transition-all hover:-translate-y-1 hover:scale-105 flex items-center justify-center gap-2">
              Browse Rentals <FiArrowRight />
            </button>
            <button className="w-full sm:w-auto text-white px-8 py-4 rounded-full font-bold transition-all hover:bg-white/10 border border-white/30 shadow-lg">
              Contact Sales
            </button>
          </div> */}
        </motion.div>
      </div>
    </section>
  );
}
